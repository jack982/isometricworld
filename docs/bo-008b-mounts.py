#!/usr/bin/env python3
"""Operator-only LOCAL edit of an exported live Swarm YAML; no Docker/network calls.
Requires PyYAML. Never replace a running stack with the historical repository template.
"""
import argparse
import copy
import difflib
import pathlib
import re
import yaml


def update(text, release_id, frontend_target, tiles_target):
    if not re.fullmatch(r'[a-z0-9][a-z0-9-]{0,79}', release_id):
        raise ValueError('unsafe release ID')
    if frontend_target == tiles_target or not all(t.startswith('/') for t in (frontend_target, tiles_target)):
        raise ValueError('supply distinct actual absolute container targets')
    before = yaml.safe_load(text)
    after = copy.deepcopy(before)
    service = after['services']['web']
    labels = service['deploy']['labels']
    if isinstance(labels, list):
        labels = dict(s.split('=', 1) for s in labels)
    if not any(v == 'websecure' for k, v in labels.items() if k.endswith('.entrypoints')):
        raise ValueError('unexpected entrypoint')
    if not any(v == 'leresolver' for k, v in labels.items() if k.endswith('.certresolver')):
        raise ValueError('unexpected resolver')
    networks = after['networks']
    if not any(v.get('external') and v.get('name', k) == 'traefik-public' for k, v in networks.items()):
        raise ValueError('expected external traefik-public network')
    changes = []
    for target, suffix in ((frontend_target, 'frontend/dist'), (tiles_target, 'r2-public')):
        matches = []
        for i, volume in enumerate(service['volumes']):
            if isinstance(volume, str):
                parts = volume.split(':')
                if len(parts) == 3 and parts[1] == target and parts[2] == 'ro':
                    matches.append((i, parts[0]))
            elif volume.get('type') == 'bind' and volume.get('target') == target and volume.get('read_only') is True:
                matches.append((i, volume['source']))
        if len(matches) != 1:
            raise ValueError('expected exactly one read-only bind for ' + target)
        i, old = matches[0]
        if not old.startswith('/srv/bolognaisometrica/') or text.count(old) != 1:
            raise ValueError('ambiguous/unexpected existing source; operator review required')
        new = '/srv/bolognaisometrica/releases/' + release_id + '/' + suffix
        if old == new:
            raise ValueError('release already selected')
        volume = service['volumes'][i]
        if isinstance(volume, str):
            service['volumes'][i] = new + volume[len(old):]
        else:
            volume['source'] = new
        changes.append((old, new))
    result = text
    for old, new in changes:
        result = result.replace(old, new, 1)
    if yaml.safe_load(result) != after:
        raise ValueError('unexpected YAML changes')
    return result, changes


def main():
    p = argparse.ArgumentParser(description=__doc__)
    p.add_argument('live_yaml')
    p.add_argument('output_yaml')
    p.add_argument('--id', required=True)
    p.add_argument('--frontend-target', required=True)
    p.add_argument('--tiles-target', required=True)
    a = p.parse_args()
    original = pathlib.Path(a.live_yaml).read_text()
    result, changes = update(original, a.id, a.frontend_target, a.tiles_target)
    with open(a.output_yaml, 'x') as f:
        f.write(result)
    with open(a.output_yaml + '.diff', 'x') as f:
        f.writelines(difflib.unified_diff(original.splitlines(True), result.splitlines(True), fromfile=a.live_yaml, tofile=a.output_yaml))
    print('LOCAL ONLY: exactly two mount sources changed:', changes)


if __name__ == '__main__':
    main()

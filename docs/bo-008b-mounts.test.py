import importlib.util
import unittest
import yaml
s = importlib.util.spec_from_file_location('mounts', 'docs/bo-008b-mounts.py')
m = importlib.util.module_from_spec(s)
s.loader.exec_module(m)

# Synthetic fixture only. These targets are NOT claimed to match the running service.
FIXTURE = '''services:
  web:
    image: nginx:stable-alpine
    volumes:
      - /srv/bolognaisometrica/releases/r3/dist:/usr/share/nginx/html:ro
      - /srv/bolognaisometrica/releases/r3/tiles:/srv/tiles:ro
      - /srv/bolognaisometrica/nginx.conf:/etc/nginx/conf.d/default.conf:ro
    networks: [traefik-public]
    deploy:
      placement:
        constraints: [node.hostname == docker-ce-ubuntu-8gb-nbg1-1]
      labels:
        - traefik.enable=true
        - traefik.docker.network=traefik-public
        - traefik.http.routers.bologna.rule=Host(`bolognaisometrica.jacopopenazzi.it`)
        - traefik.http.routers.tiles.rule=Host(`tiles.bolognaisometrica.jacopopenazzi.it`)
        - traefik.http.routers.bologna.entrypoints=websecure
        - traefik.http.routers.tiles.entrypoints=websecure
        - traefik.http.routers.bologna.tls.certresolver=leresolver
        - traefik.http.routers.tiles.tls.certresolver=leresolver
        - traefik.http.services.bologna.loadbalancer.server.port=80
networks:
  traefik-public:
    external: true
'''
class MountTests(unittest.TestCase):
    def test_exact_two_source_changes_preserve_everything_else(self):
        out, changes = m.update(FIXTURE, 'bo-new', '/usr/share/nginx/html', '/srv/tiles')
        self.assertEqual(len(changes), 2)
        restored = out
        for old, new in changes:
            restored = restored.replace(new, old)
        self.assertEqual(restored, FIXTURE)
        self.assertEqual(yaml.safe_load(out)['services']['web']['volumes'][2], yaml.safe_load(FIXTURE)['services']['web']['volumes'][2])
    def test_unknown_targets_duplicate_unsafe_id_and_wrong_topology_rejected(self):
        for text, ident, front, tile in ((FIXTURE, '../bad', '/usr/share/nginx/html', '/srv/tiles'), (FIXTURE, 'ok', '/unknown', '/srv/tiles'), (FIXTURE, 'ok', '/srv/tiles', '/srv/tiles'), (FIXTURE.replace('leresolver', 'other'), 'ok', '/usr/share/nginx/html', '/srv/tiles')):
            with self.assertRaises((ValueError, KeyError)):
                m.update(text, ident, front, tile)
    def test_long_mount_syntax(self):
        d = yaml.safe_load(FIXTURE)
        d['services']['web']['volumes'][0] = dict(type='bind', source='/srv/bolognaisometrica/releases/r3/dist', target='/usr/share/nginx/html', read_only=True)
        out, changes = m.update(yaml.safe_dump(d), 'bo-new', '/usr/share/nginx/html', '/srv/tiles')
        self.assertEqual(len(changes), 2)
        self.assertTrue(yaml.safe_load(out)['services']['web']['volumes'][0]['read_only'])
if __name__ == '__main__':
    unittest.main()

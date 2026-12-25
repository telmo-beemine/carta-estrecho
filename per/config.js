// La web pública funciona sin un servidor de perfiles.
window.PER_CONFIG = {
  api: ['127.0.0.1', 'localhost', '[::1]'].includes(location.hostname) ? location.origin + '/api/per' : ''
};

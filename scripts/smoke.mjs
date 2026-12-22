import makeWASocket, { proto, USyncQuery } from '../lib/index.js';

if (typeof makeWASocket !== 'function') {
  throw new Error('makeWASocket missing');
}
if (!proto?.Message) {
  throw new Error('WAProto.Message missing');
}
const q = new USyncQuery();
if (typeof q.withFeatureProtocol !== 'function') {
  throw new Error('USyncQuery merge incomplete');
}
console.log('smoke ok');
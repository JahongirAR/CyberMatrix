import assert from 'node:assert/strict';
import { desTransform } from '../src/algorithmLab/desCipher.js';
import { executeAlgorithm, getAlgorithmCatalog, getAlgorithmGroups } from '../src/algorithmLab/algorithmLab.js';

const algorithmCatalog = getAlgorithmCatalog();
const algorithmGroups = getAlgorithmGroups();
const groupedAlgorithmIds = algorithmGroups.flatMap(group => group.algorithms);
assert.equal(algorithmCatalog.length, 15);
assert.equal(new Set(groupedAlgorithmIds).size, groupedAlgorithmIds.length);
assert.deepEqual([...groupedAlgorithmIds].sort(), algorithmCatalog.map(algorithm => algorithm.id).sort());
assert.ok(algorithmCatalog.every(algorithm => algorithm.title && algorithm.intro && algorithm.fields && algorithm.actions.length));
assert.deepEqual(algorithmGroups.map(group => group.id), ['classic', 'symmetric', 'asymmetric', 'integrity']);

const affineCipher = (await executeAlgorithm('affine', 'encrypt', 'HELLO', { a: '5', b: '8' })).output;
assert.equal(affineCipher, 'RCLLA');
assert.equal((await executeAlgorithm('affine', 'decrypt', affineCipher, { a: '5', b: '8' })).output, 'HELLO');
await assert.rejects(executeAlgorithm('affine', 'encrypt', 'HELLO', { a: '2', b: '8' }));

const caesarCipher = (await executeAlgorithm('caesar', 'encrypt', 'XYZ!', { shift: '3' })).output;
assert.equal(caesarCipher, 'ABC!');
assert.equal((await executeAlgorithm('caesar', 'decrypt', caesarCipher, { shift: '3' })).output, 'XYZ!');
const vigenereCipher = (await executeAlgorithm('vigenere', 'encrypt', 'ATTACKATDAWN', { key: 'LEMON' })).output;
assert.equal(vigenereCipher, 'LXFOPVEFRNHR');
assert.equal((await executeAlgorithm('vigenere', 'decrypt', vigenereCipher, { key: 'LEMON' })).output, 'ATTACKATDAWN');

const substitutionCipher = (await executeAlgorithm('substitution', 'encrypt', 'HELLO', { key: 'QWERTYUIOPASDFGHJKLZXCVBNM' })).output;
assert.equal((await executeAlgorithm('substitution', 'decrypt', substitutionCipher, { key: 'QWERTYUIOPASDFGHJKLZXCVBNM' })).output, 'HELLO');
await assert.rejects(executeAlgorithm('substitution', 'encrypt', 'HELLO', { key: 'NOT-A-VALID-ALPHABET' }));

const hillCipher = (await executeAlgorithm('hill', 'encrypt', 'ACT', { matrix: '3 3; 2 5' })).output;
assert.equal(hillCipher, 'GKWX');
assert.equal((await executeAlgorithm('hill', 'decrypt', hillCipher, { matrix: '3 3; 2 5' })).output, 'ACTX');
const hillRepoVector = (await executeAlgorithm('hill', 'encrypt', 'ACT', { matrix: '6 24 1; 13 16 10; 20 17 15' })).output;
assert.equal(hillRepoVector, 'POH');
assert.equal((await executeAlgorithm('hill', 'decrypt', hillRepoVector, { matrix: '6 24 1; 13 16 10; 20 17 15' })).output, 'ACT');
await assert.rejects(executeAlgorithm('hill', 'encrypt', 'ACT', { matrix: '2 4; 2 4' }));

const fencePlaintext = 'WEAREDISCOVEREDFLEEATONCE';
const fenceCipher = (await executeAlgorithm('railfence', 'encrypt', fencePlaintext, { rails: '3' })).output;
assert.equal(fenceCipher, 'WECRLTEERDSOEEFEAOCAIVDEN');
assert.equal((await executeAlgorithm('railfence', 'decrypt', fenceCipher, { rails: '3' })).output, fencePlaintext);

assert.equal((await executeAlgorithm('atbash', 'encrypt', 'HELLO')).output, 'SVOOL');
assert.equal((await executeAlgorithm('atbash', 'decrypt', 'SVOOL')).output, 'HELLO');

const columnPlaintext = 'WEAREDISCOVEREDFLEEATONCE';
const columnCipher = (await executeAlgorithm('columnar', 'encrypt', columnPlaintext, { key: '3 1 4 2' })).output;
assert.equal((await executeAlgorithm('columnar', 'decrypt', columnCipher, { key: '3 1 4 2' })).output, columnPlaintext);

assert.equal((await executeAlgorithm('hash', 'digest', 'abc', { hash: 'SHA-256' })).output, 'ba7816bf8f01cfea414140de5dae2223b00361a396177a9cb410ff61f20015ad');
const xorPlaintext = 'Salom, dunyo! 🔐';
const xorCipher = (await executeAlgorithm('xor', 'encrypt', xorPlaintext, { key: 'kalit' })).output;
assert.equal((await executeAlgorithm('xor', 'decrypt', xorCipher, { key: 'kalit' })).output, xorPlaintext);

const aesPlaintext = 'AES-GCM darsi';
const aesPacket = (await executeAlgorithm('aes', 'encrypt', aesPlaintext, { passphrase: 'demo-parol' })).output;
assert.equal(aesPacket.split('.').length, 3);
assert.equal((await executeAlgorithm('aes', 'decrypt', aesPacket, { passphrase: 'demo-parol' })).output, aesPlaintext);
await assert.rejects(executeAlgorithm('aes', 'decrypt', aesPacket, { passphrase: 'noto‘g‘ri' }));

const desCipher = desTransform('0123456789ABCDEF', '133457799BBCDFF1', 'encrypt');
assert.equal(desCipher, '85E813540F0AB405');
assert.equal(desTransform(desCipher, '133457799BBCDFF1', 'decrypt'), '0123456789ABCDEF');

const rsaCipher = (await executeAlgorithm('rsa', 'encrypt', '65', { p: '61', q: '53', e: '17' })).output;
assert.equal(rsaCipher, '2790');
assert.equal((await executeAlgorithm('rsa', 'decrypt', rsaCipher, { p: '61', q: '53', e: '17' })).output, '65');

const elgamalCipher = (await executeAlgorithm('elgamal', 'encrypt', '123', { p: '467', g: '2', x: '127', k: '53' })).output;
assert.equal((await executeAlgorithm('elgamal', 'decrypt', elgamalCipher, { p: '467', g: '2', x: '127', k: '53' })).output, '123');

const eccPoint = (await executeAlgorithm('ecc', 'calculate', '7', { p: '97', a: '2', b: '3', x: '3', y: '6' })).output;
assert.match(eccPoint, /^\(-?\d+, -?\d+\)$/);

console.log('All 15 classic_crypto algorithms and representative invalid inputs passed.');
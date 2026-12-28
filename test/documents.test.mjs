import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync, statSync } from 'node:fs'

const files = JSON.parse(readFileSync(new URL('../app/guide/files.json', import.meta.url), 'utf8'))
const names = new Set()

for (const { title, url, bytes } of Object.values(files)) {
  test(title, () => {
    const name = url.split('/').pop()
    assert.match(name, /^[^?#]+\.(pdf|zip)$/)
    assert(!names.has(name), 'Имена файлов должны быть уникальными')
    names.add(name)

    const local = new URL('../public/documents/' + name, import.meta.url)
    assert.equal(statSync(local).size, bytes, 'Проверьте размер файла в app/guide/files.json')
    const signature = name.endsWith('.pdf') ? '%PDF-' : 'PK\x03\x04'
    assert.equal(readFileSync(local).toString('latin1', 0, signature.length), signature)
  })
}

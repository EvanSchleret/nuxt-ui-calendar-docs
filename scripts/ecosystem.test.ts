import assert from 'node:assert/strict'
import { test } from 'node:test'
import { parseEcosystem } from '../server/utils/parseEcosystem'

const origin = 'https://portfolio.example'
const item = {
    name: 'example',
    fullName: 'owner/example',
    ecosystem: {
        group: 'Components',
        order: 1,
        framework: 'nuxt',
        summary: 'Calendar',
        description: 'A calendar component.',
        image: '/img/packages/example.svg'
    }
}

test('the portfolio controls links and images independently of GitHub metrics', () => {
    const docs = 'https://docs.example'
    const packages = parseEcosystem([
        { ...item, ecosystem: null },
        { ...item, ecosystem: { ...item.ecosystem, docs } }
    ], origin)
    assert.equal(packages.length, 1)
    assert.equal(packages[0]?.to, docs)
    assert.equal(packages[0]?.image, origin + item.ecosystem.image)
    assert.equal(parseEcosystem([item], origin)[0]?.to, 'https://github.com/owner/example')
    assert.deepEqual(parseEcosystem([], origin), [])
})

test('reject malformed feeds, unsafe links and invalid repository paths', () => {
    assert.throws(() => parseEcosystem({}, origin))
    assert.throws(() => parseEcosystem([{ ...item, fullName: 'owner/repo/other' }], origin))
    for (const change of [{ docs: 'javascript:void(0)' }, { image: '//other.example/example.svg' }]) {
        assert.throws(() => parseEcosystem([{ ...item, ecosystem: { ...item.ecosystem, ...change } }], origin))
    }
})

'use strict'

const assert = require('assert')
const fs = require('fs')
const handlebars = require('handlebars')
handlebars.registerHelper('or', require('./src/helpers/or'))
const render = handlebars.compile(fs.readFileSync('src/partials/header-content.hbs', 'utf8'))

for (const siteRootPath of ['.', '../../..']) {
  for (const enabled of [true, false]) {
    const components = enabled ? { webcomponents: {} } : {}
    const html = render({ siteRootPath, site: { components } })
    for (const host of ['htmx', 'vue']) {
      assert.strictEqual(html.includes(`href="${siteRootPath}/webcomponents/latest/${host}/getting-started.html"`), enabled)
    }
    for (const path of ['security/latest/secman/authentication-spring', 'vw/latest/about', 'gqlv/latest/about', 'vro/latest/about']) {
      assert(html.includes(`href="${siteRootPath}/${path}.html"`))
    }
  }
}

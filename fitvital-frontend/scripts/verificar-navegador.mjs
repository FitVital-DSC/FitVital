import { existsSync } from 'node:fs'
import { chromium } from 'playwright'

const baseUrl = process.env.VITE_VERIFY_URL ?? 'http://127.0.0.1:5173'

function findChrome() {
  const candidates = [
    process.env.CHROME_PATH,
    process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE,
    String.raw`C:\Program Files\Google\Chrome\Application\chrome.exe`,
    String.raw`C:\Program Files (x86)\Google\Chrome\Application\chrome.exe`,
    `${process.env.LOCALAPPDATA ?? ''}\\Google\\Chrome\\Application\\chrome.exe`,
  ].filter(Boolean)

  return candidates.find((candidate) => existsSync(candidate))
}

const executablePath = findChrome()
let browser
try {
  browser = executablePath
    ? await chromium.launch({ headless: true, executablePath })
    : await chromium.launch({ headless: true })
} catch (error) {
  console.error('Navegador não encontrado:')
  console.error('- Instale Google Chrome e defina CHROME_PATH, ou')
  console.error('- Execute pnpm exec playwright install chromium')
  console.error(String(error))
  process.exit(2)
}
const page = await browser.newPage()
const consoleErrors = []
page.on('console', (message) => {
  if (message.type() === 'error') consoleErrors.push(message.text())
})

try {
  await page.goto(`${baseUrl}/`)
  await page.waitForURL(`${baseUrl}/login`)

  await page.goto(`${baseUrl}/dashboard`)
  await page.getByRole('heading', { name: 'Dashboard', exact: true }).waitFor()

  await page.goto(`${baseUrl}/unauthorized`)
  await page.getByRole('heading', { name: 'Acesso negado', exact: true }).waitFor()

  await page.goto(`${baseUrl}/login`)
  await page.getByRole('heading', { name: 'Login', exact: true }).waitFor()
  await page.getByLabel('E-mail').fill('aluno@example.test')
  await page.getByLabel('Senha').fill('senha-teste')
  await page.getByRole('button', { name: 'Entrar' }).click()
  await page.waitForTimeout(250)

  const finalUrl = page.url()
  if (finalUrl !== `${baseUrl}/login`) {
    throw new Error(`Envio alterou a URL para ${finalUrl}; esperado ${baseUrl}/login`)
  }

  await page.goto(`${baseUrl}/rota-inexistente`)
  if (await page.getByRole('heading').count()) {
    throw new Error('Uma rota inexistente exibiu uma tela conhecida')
  }

  if (consoleErrors.length) {
    throw new Error(`Erros no console: ${consoleErrors.join(' | ')}`)
  }

  console.log('Verificação de navegador: passou')
  console.log(`- Rotas /, /login, /dashboard e /unauthorized confirmadas`)
  console.log('- Login permaneceu em /login após envio')
  console.log('- Nenhum erro de console foi observado')
} finally {
  await browser.close()
}

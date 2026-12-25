import { expect, test } from '@playwright/test'

test('a tela inicial abre e permite começar como visitante', async ({
  page,
}) => {
  await page.goto('/')
  await expect(page.getByRole('heading', { level: 1 })).toBeVisible()
  await page.getByRole('button', { name: 'Começar o teste' }).click()
  await expect(page.getByText('Pergunta 1 de 30')).toBeVisible()
})

test('a prévia de link aponta para uma imagem que existe', async ({
  page,
  request,
}) => {
  await page.goto('/')
  const image = await page
    .locator('meta[property="og:image"]')
    .getAttribute('content')
  const url = new URL(image ?? '')
  expect(url.protocol).toBe('https:')

  // A URL é absoluta, como os sites de mensagem exigem; aqui se testa o
  // mesmo caminho no servidor local.
  const response = await request.get(url.pathname)
  expect(response.ok()).toBe(true)
  expect(response.headers()['content-type']).toBe('image/jpeg')
  await expect(page.locator('link[rel="canonical"]')).toHaveAttribute(
    'href',
    `${url.origin}/`,
  )
})

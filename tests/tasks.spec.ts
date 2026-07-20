import {  test } from '@playwright/test'

import { Cadastro, login, } from './fixtures/task.serverest'
import { PostCadastra } from './support/helpers'
import { inputPage } from './support/pages/tasks'


test('cadastrar novo usuário', async ({page}) => {
    const inputCadastro: Cadastro = {
        nome:"Vitor Alberto",
        email:"vitorqa@teste.com",
        password:"1234",
        administrador: "true"
    }

    const tasksPage: inputPage = new inputPage(page)
    await tasksPage.go()
    await tasksPage.create(inputCadastro)
    await tasksPage.verificar("Cadastro realizado com sucesso")
    
})

test('fazer login no serverest', async ({ page}) => {   
    const inputLogin: login = {
    "email": "@teste.com",
    "password":"1234"
    }
   const tasksPage: inputPage = new inputPage(page)
   await tasksPage.goLO()
   await tasksPage.login(inputLogin)
   
})
test('Não permitir usuário duplicado', async ({request,page}) =>{

    const inputCadastro: Cadastro = {
        nome:"Vitor Alberto",
        email:"vitorqa@teste.com",
        password:"1234",
        administrador: "true"
    }

   await PostCadastra(request,inputCadastro)
 
   await page.goto('https://front.serverest.dev/cadastrarusuarios')

  const tasksPage: inputPage = new inputPage(page)
  await tasksPage.goserve()
  await tasksPage.create(inputCadastro)
  await tasksPage.verificar("Este email já está sendo usado")

})

test('Campo obrigatório EMAIL', async ({page}) => {

    const inputLogin: login = {
    "email": "",
    "password":"1234"
    }

    const tasksPage = new inputPage(page)
    await tasksPage.goLO()
    await tasksPage.login(inputLogin)
    await tasksPage.verificar('Email é obrigatório')
    
    
})


test('Campo obrigatório PASSWORD', async ({page}) => {

    const inputLogin: login = {
    "email": "vitorqa@testes.com",
    "password":""
    }

    const tasksPage = new inputPage(page)
    await tasksPage.goLO()
    await tasksPage.login(inputLogin)
    await tasksPage.verificar('Password é obrigatório')
})

test('Campo obrigatório CADASTRO NOME', async ({page}) => {
   
    const inputCadastro: Cadastro = {
    nome:"",
    email:"vitorqa@testes.com",
    password:"1234",
    administrador: "true"
    }

    const tasksPage: inputPage = new inputPage(page)
    await tasksPage.go()
    await tasksPage.create(inputCadastro)
    await tasksPage.verificar('Nome é obrigatório')
})

test('Campo obrigatório CADASTRO EMAIL', async ({page}) => {
   
    const inputCadastro: Cadastro = {
    nome:"Vitor Santos",
    email:"",
    password:"1234",
    administrador: "true"
    }

    const tasksPage: inputPage = new inputPage(page)
    await tasksPage.go()
    await tasksPage.create(inputCadastro)
    await tasksPage.verificar('Email é obrigatório')
})

test('Campo obrigatório CADASTRO PASSWORD', async ({page}) => {
   
    const inputCadastro: Cadastro = {
    nome:"Vitor Santos",
    email:"vitorqa@teste.com",
    password:"",
    administrador: "true"
    }

    const tasksPage: inputPage = new inputPage(page)
    await tasksPage.go()
    await tasksPage.create(inputCadastro)
    await tasksPage.verificar('Password é obrigatório')
}) 
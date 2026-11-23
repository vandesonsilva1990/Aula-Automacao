import { test, expect, TestInfo} from '@playwright/test';
import { LoginPage } from '../page/login_page';
import { HomePage } from '../page/home_page';
import { KathflixApi, ADMIN } from '../api_helper/kathflix_api';

const SENHA_USUARIO_TESTE = 'Senha123'
const CENARIOS_COM_USUARIOS = ['login com sucesso']

let loginPage: LoginPage
let homePage: HomePage
const api = new KathflixApi()
let prefixoUsuario: string
let createUser: string

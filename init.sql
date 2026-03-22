-- Habilita a extensão para geração de UUID caso não esteja ativa
CREATE EXTENSION IF NOT EXISTS "pgcrypto";

-- Criar a tabela de Usuarios
CREATE TABLE IF NOT EXISTS usuarios (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    nome VARCHAR(100) NOT NULL,
    telefone VARCHAR(20),
    cpf VARCHAR(14) UNIQUE NOT NULL
);

-- Criar a tabela de Endereco
CREATE TABLE IF NOT EXISTS endereco (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    rua VARCHAR(150) NOT NULL,
    numero VARCHAR(10),
    bairro VARCHAR(100),
    usuario_id UUID,
    CONSTRAINT fk_usuario 
        FOREIGN KEY(usuario_id) 
        REFERENCES usuarios(id) 
        ON DELETE CASCADE
);

-- Criar a tabela de Endereco
CREATE TABLE IF NOT EXISTS endereco2 (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    rua VARCHAR(150) NOT NULL,
    numero VARCHAR(10),
    bairro VARCHAR(100),
    usuario_id UUID REFERENCES usuarios(id) ON DELETE CASCADE
);
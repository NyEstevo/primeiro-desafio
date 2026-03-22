async function testDatabase() {
  try {
    await client.connect();
    console.log("✅ Conectado!");

    // 1. Inserir Usuário (CPF único para evitar erro de duplicidade)
    const resUser = await client.query(
      'INSERT INTO usuarios (nome, telefone, cpf) VALUES ($1, $2, $3) RETURNING id',
      ['Novo Usuario', '11988887777', `cpf-${Date.now()}`] // CPF dinâmico para teste
    );
    const userId = resUser.rows[0].id;

    // 2. Query para a tabela endereco
    const sqlEnd1 = 'INSERT INTO endereco (rua, numero, bairro, usuario_id) VALUES ($1, $2, $3, $4)';
    await client.query(sqlEnd1, ['Rua das Flores', '100', 'Centro', userId]);

    // 3. Query para a tabela endereco2 (A nova que você pediu)
    const sqlEnd2 = 'INSERT INTO endereco2 (rua, numero, bairro, usuario_id) VALUES ($1, $2, $3, $4) RETURNING rua';
    
    // Inserindo 3 registros na endereco2 de uma vez usando um loop
    const ruasParaInserir = ['Marginal Pinheiros', 'Av. Brasil', 'Rua Augusta'];
    
    for (const rua of ruasParaInserir) {
      const res = await client.query(sqlEnd2, [rua, '500', 'Bairro Novo', userId]);
      console.log(`🏠 Endereço 2 inserido: ${res.rows[0].rua}`);
    }

    console.log("🚀 Todas as tabelas populadas com sucesso!");

  } catch (err) {
    console.error("❌ Erro:", err.message);
  } finally {
    await client.end();
  }
}
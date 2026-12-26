export async function listUsers(req: Request, res: Response) {
  const ids = (req.query.ids as string).split(',');
  const users = [];
  for (const id of ids) {
    const u = await db.query('SELECT * FROM users WHERE id = ' + id);
    users.push(u.rows[0]);
  }
  console.log('listed', users.length);
  res.json(users);
}

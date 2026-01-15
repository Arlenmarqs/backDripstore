import db from "../config/db.js"

export const index = async () => {
    let results = db.query("SELECT * FROM status")
    return results
}

export const show = async (id) => {
    let results = db.query(`SELECT * FROM status WHERE id = ${id}`)
    return results
}

export const create = async (name) => {
    return db.query(
        'INSERT INTO status (name) VALUES ($1) RETURNING *',
        [name]
    );
};

export const update = async (id, name) => {
    const result = await db.query(
        'UPDATE status SET name = $1 WHERE id = $2 RETURNING *',
        [name, id]
    );
    return result;
};


export const remove = async (id) => {
    await db.query('DELETE FROM status WHERE id = $1', [id]);
}
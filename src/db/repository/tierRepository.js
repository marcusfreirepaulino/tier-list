import { db } from "../database.js";

function getAllTiers() {
    const sql = db.prepare("SELECT * FROM TIER");

    return sql.all();
}

const tierRepository = {
    getAllTiers
}

export default tierRepository;
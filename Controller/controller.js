const mysql = require('mysql2/promise');

const pool = mysql.createPool({
  host: 'localhost',
  user: 'abc',
  password: '1234',
  database: 'db'
});

exports.addTaskController = async (req, res) => {
  try {
    const data=JSON.parse(req.body.data.toString())

    const [result] = await pool.execute(
      `INSERT INTO tasks (title, description,date) VALUES (?, ?)`,
      [data.name, data.desc,data.date]
    );

    res.status(200).json({
      message: "Task added successfully",
    });

  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Database error" });
  }
};


exports.getTasks=async(req,res)=>{
    try{
        const data=JSON.parse(req.body.data.toString())

    const [result] = await pool.execute(
      `Select [title] as name,[description] as desc from tasks where date=GETDATE()`
    );

    res.status(200).json({
      result:result,
    });
    }catch (error) {
    console.error(error);
    res.status(500).json({ message: "Database error" });
  }
}
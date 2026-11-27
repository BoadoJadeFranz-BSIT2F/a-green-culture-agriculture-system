require('dotenv').config();
const mysql=require('mysql2/promise');
const bcrypt=require('bcryptjs');
(async()=>{
 const email=process.env.ADMIN_EMAIL?.trim().toLowerCase(); const password=process.env.ADMIN_PASSWORD;
 if(!email||!password||!(/^[\x20-\x7E]{8,72}$/.test(password))||!/[a-z]/i.test(password)||!/\d/.test(password)) throw new Error('Set ADMIN_EMAIL and ADMIN_PASSWORD (8–72 printable ASCII characters, letter and number) in .env');
 const db=await mysql.createConnection({host:process.env.DB_HOST||'127.0.0.1',port:Number(process.env.DB_PORT||3306),user:process.env.DB_USERNAME||'root',password:process.env.DB_PASSWORD||'',database:process.env.DB_DATABASE||'a_green_culture_db'});
 try { const [rows]=await db.execute('SELECT userRole FROM users WHERE email = ?',[email]); if(rows.length){if(rows[0].userRole!=='admin') throw new Error('Email already belongs to a non-admin'); console.log('Admin already exists; password was not changed.');return;}
 await db.execute('INSERT INTO users (firstName,lastName,email,password,contactNumber,userRole) VALUES (?,?,?,?,?,?)',['System','Administrator',email,await bcrypt.hash(password,10),'00000000000','admin']); console.log('Admin created successfully.'); }
 finally {await db.end();}
})().catch(e=>{console.error(e.message);process.exitCode=1;});

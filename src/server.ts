import express , {Request , Response} from "express"
import connectDB from "./config/db";
import router from "./routes/employe.route";
import SalaryRoute from "./routes/salary.routes"
import AuthRoute from "./routes/auth.routes"
import PayrolRoute from "./routes/payroll.routes"



const app = express();



app.use(express.json())
connectDB()
app.get('/',(req,res)=>{
    res.send("Salary calculate backend")
})

app.use('/api/employee',router)
app.use('/api/salary',SalaryRoute)
app.use('/api/user',AuthRoute)
app.use('/api/payrol',PayrolRoute)

app.listen(5000,()=>{
   console.log( `server is running on ${5000}`);
   
})
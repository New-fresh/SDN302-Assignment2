const express =
require("express");

const connectDB =
require("./config/db");

const orderManagementRoutes =
require("./routes/orderManagementRoutes");

const app =
express();

connectDB();

app.set(
"view engine",
"ejs"
);

app.use(
express.urlencoded({
extended:true
})
);

app.use(
orderManagementRoutes
);

app.listen(
3000,
()=>{
console.log(
"Server running"
);
}
);
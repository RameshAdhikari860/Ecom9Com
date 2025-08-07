import axios from "axios";
import Order from "../models/Order.js";
// import order from "../models/Order.js";


const createOrder = async (data) => {
  return await Order.create(data);
};


const getOrderById = (id)=>{
  return Order.findById(id)
}

const getOrderByUserId = (userId)=>{
  return Order.find({ user: userId });
}

const updateOrderStatus =async (id,status)=>{

   return await  Order.findByIdAndUpdate(id,{
    orderStatus : status
   },{new:true})
}

const updatePaymentStatus = async(id,status)=>{



   return await Order.findByIdAndUpdate(id,{
    paymentStatus : status
   },{new:true})
}

const updateKhaltiPaymentStatus = async(pidx,totalAmount,userId)=>{
    const order = await Order.findOne({pidx});
    if(!order){throw new Error("No order found")}

    console.log(order.totalAmount,totalAmount)

    if(order.totalAmount !== totalAmount){throw new Error("Some error occured warning!!")}
    // if(order.user !== userId){throw new Error("Invalid Operation")}

     const result = await axios.post('https://dev.khalti.com/api/v2/epayment/lookup/',{pidx},{
        headers :{
          Authorization :  `Key ${process.env.KHALTI_SECRET_KEY}`,
          "Content-Type" : "application/json"
        }
      })
      console.log(result.data)
     if(result.data.status !=='Completed'){throw new Error("Payment is not completed")}
      if(result.data.total_amount !== order.totalAmount *100 ) {throw new Error("Amount didnt matched")}
    return  await Order.findOneAndUpdate({pidx},{paymentStatus :"COMPLETED",orderStatus:"CONFIRMED"})


}

export default {
  updateKhaltiPaymentStatus,createOrder,getOrderById,getOrderByUserId,updatePaymentStatus,updateOrderStatus
}
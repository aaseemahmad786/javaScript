//  const num=[1,2,3,4,5,6,7,8,9,10]
// // const newNum=num.map((num)=>{return num+10})
// // console.log(newNum);
const shoppingcard=[
    {itemName:"js course",
        price:2099
    },
    {itemName:"cpp course",
         price:2045
    },
    {itemName:"c program",
        price:1045

    }
]
 const price=shoppingcard.reduce((acc,item)=>acc+item.price,0)
 console.log(price);
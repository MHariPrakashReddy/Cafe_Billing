import { useEffect, useMemo, useState } from "react";

import MenuCard from "../components/MenuCard";
import OrderItem from "../components/OrderItem";

import { getMenuItems } from "../services/menuService";
import { createOrder } from "../services/orderService";


function Orders() {


    const [menuItems, setMenuItems] = useState([]);

    const [customerName, setCustomerName] = useState("");

    const [customerEmail, setCustomerEmail] = useState("");

    const [selectedItems, setSelectedItems] = useState([]);

    const [search, setSearch] = useState("");

    const [selectedCategory, setSelectedCategory] = useState("All");



    useEffect(() => {

        loadMenu();

    }, []);



    const loadMenu = async () => {

        try {

            const data = await getMenuItems();

            setMenuItems(data);

        }

        catch(error){

            console.log(error);

            alert("Failed to load menu");

        }

    };



    const categories = useMemo(() => {

        const names = menuItems
            .map(item => item.category?.name)
            .filter(Boolean);


        return [
            "All",
            ...new Set(names)
        ];

    }, [menuItems]);



    const filteredMenu = menuItems.filter(item => {

        const matchesSearch =
            item.itemName
            .toLowerCase()
            .includes(search.toLowerCase());


        const matchesCategory =
            selectedCategory === "All" ||
            item.category?.name === selectedCategory;


        return matchesSearch && matchesCategory;

    });



    const addItem = (menuItem) => {

        const existing =
            selectedItems.find(
                item => item.menuItemId === menuItem.id
            );


        if(existing){

            setSelectedItems(

                selectedItems.map(item =>

                    item.menuItemId === menuItem.id

                    ?

                    {
                        ...item,
                        quantity:item.quantity + 1
                    }

                    :

                    item

                )

            );

        }

        else {

            setSelectedItems([

                ...selectedItems,

                {

                    menuItemId:menuItem.id,

                    itemName:menuItem.itemName,

                    price:menuItem.price,

                    quantity:1

                }

            ]);

        }

    };



    const increaseQty = (id)=>{

        setSelectedItems(

            selectedItems.map(item =>

                item.menuItemId === id

                ?

                {
                    ...item,
                    quantity:item.quantity + 1
                }

                :

                item

            )

        );

    };



    const decreaseQty = (id)=>{

        setSelectedItems(

            selectedItems

            .map(item =>

                item.menuItemId === id

                ?

                {
                    ...item,
                    quantity:item.quantity - 1
                }

                :

                item

            )

            .filter(item => item.quantity > 0)

        );

    };



    const total = useMemo(()=>{

        return selectedItems.reduce(

            (sum,item)=>

                sum + item.price * item.quantity,

            0

        );

    },[selectedItems]);




    const placeOrder = async()=>{


        if(customerName.trim()===""){

            alert("Enter Customer Name");

            return;

        }



        if(customerEmail.trim()===""){

            alert("Enter Customer Email");

            return;

        }



        if(selectedItems.length===0){

            alert("Select at least one item");

            return;

        }



        const payload = {

            userId: 8,

            customerName,

            customerEmail,

            totalAmount: total,

            items:selectedItems.map(item=>({

                menuItemId:item.menuItemId,

                quantity:item.quantity

            }))

        };



        try{


            await createOrder(payload);


            alert(
                "Order Created Successfully"
            );


            setCustomerName("");

            setCustomerEmail("");

            setSelectedItems([]);

            setSelectedCategory("All");

            setSearch("");

        }


        catch(error){


            console.log(error);

            alert(
                "Failed to create order"
            );

        }


    };



    return (

        <div className="container-fluid">


            <h2 className="mb-4">
                Orders
            </h2>



            <div className="row">


                <div className="col-lg-7">


                    <div className="card shadow">


                        <div className="card-body">


                            <label className="fw-bold">

                                Customer Name

                            </label>


                            <input

                                type="text"

                                className="form-control mt-2"

                                placeholder="Enter customer name"

                                value={customerName}

                                onChange={(e)=>

                                    setCustomerName(e.target.value)

                                }

                            />



                            <label className="fw-bold mt-3">

                                Customer Email

                            </label>



                            <input

                                type="email"

                                className="form-control mt-2"

                                placeholder="Enter customer email"

                                value={customerEmail}

                                onChange={(e)=>

                                    setCustomerEmail(e.target.value)

                                }

                            />



                            <input

                                className="form-control form-control-lg mt-4"

                                placeholder="🔍 Search Menu..."

                                value={search}

                                onChange={(e)=>

                                    setSearch(e.target.value)

                                }

                            />



                            <div className="category-buttons mt-3">


                                {categories.map(category=>(


                                    <button

                                        key={category}

                                        className={

                                            selectedCategory===category

                                            ?

                                            "category-btn active-category"

                                            :

                                            "category-btn"

                                        }


                                        onClick={()=>setSelectedCategory(category)}

                                    >

                                        {category}

                                    </button>


                                ))}


                            </div>



                            <div className="row mt-3">


                                {
                                    filteredMenu.map(item=>(

                                        <MenuCard

                                            key={item.id}

                                            item={item}

                                            onAdd={addItem}

                                        />

                                    ))
                                }


                            </div>


                        </div>


                    </div>


                </div>





                <div className="col-lg-5">


                    <div className="card shadow">


                        <div className="card-body">


                            <h4>
                                Current Order
                            </h4>



                            {

                            selectedItems.length===0

                            ?

                            <p className="text-muted">

                                No items selected

                            </p>

                            :

                            selectedItems.map(item=>(


                                <OrderItem

                                    key={item.menuItemId}

                                    item={item}

                                    increaseQty={increaseQty}

                                    decreaseQty={decreaseQty}

                                />


                            ))

                            }




                            <div className="total-card">

                                <span>
                                    Grand Total
                                </span>


                                <h2>
                                    ₹ {total}
                                </h2>


                            </div>



                            <button

                                className="btn btn-outline-danger w-100 mb-2"

                                onClick={()=>setSelectedItems([])}

                            >

                                Clear Cart

                            </button>



                            <button

                                className="btn btn-primary w-100"

                                onClick={placeOrder}

                            >

                                Place Order

                            </button>



                        </div>


                    </div>


                </div>



            </div>


        </div>

    );


}


export default Orders;
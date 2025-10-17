const proModel = require('../models/productmodel'); 
console.log(proModel);
exports.createUser = async (req, res) => {
    try {
        console.log(req.body);
        const name = req.body.name;
        const price = req.body.price;
        const category = req.body.category;

        let discount = 0;
        if(category === 'A')
        {
        discount = 0.15;
        }
        else if(category === 'B')
        {
        discount = 0.20;
        }
        else if(category === 'C')
        {
        discount = 0.10;
        }
        else if(category === 'D')
        {
        discount = 0.30;
        }
        else if(category === 'E')
        {
        discount = 0.05;
        }

        const discountedprice = Number(price) - (Number(price)*discount);
        const newData = {name, price, discountedprice, category};
        const newUser = await proModel.create(newData);
        
        console.log(newUser);
        res.send({
            "status": 200,
            "message": "New product added successfully"
        });
    } catch (err) {
      console.log(err);
        res.send({
            "status": 500,
            "message": "New product added failed"
        });
    }
};
const xlsx = require("xlsx");
const User = require("../models/User");
const Expense = require("../models/Expense");



// Add Expense source
exports.addExpense = async (req, res) => {
    const userId = req.user.id;

    try {
        const { icon, category, amount , date  } = req.body;


        if(!category || !amount || !date) {
            return res.status(400).json({ message: "All fields are required" });
        }

        const newExpense = new Expense({
            userId,
            icon,
            category,
            amount,
            date: new Date(date),
        });

        await newExpense.save();
        res.status(200).json(newExpense);
    } catch (error) {
        res.status(500).json({ message: "Error adding income", error: error.message });
    }
}



// get All Expense source
exports.getAllExpense = async (req, res) => {
    const userId = req.user.id;

    try {
        const expense = (await Expense.find({ userId })).toSorted({createdAt: -1});
        res.json(expense);
    } catch (error) {
        res.status(500).json({ message: "Error getting incomes", error: error.message });
    }
}





// delete Expense source
exports.deleteExpense = async (req, res) => {
    // const userId = req.user.id;
    
    try{
        await Expense.findByIdAndDelete(req.params.id);
        res.json({ message: "Income deleted successfully" });
    } catch (error) {
        res.status(500).json({ message: "Error deleting income", error: error.message });
    }
}



// download Income Excel
exports.downloadExpenseExcel = async (req, res) => {
    const userId = req.user.id;
    try {
        const expense = (await Expense.find({ userId })).toSorted({createdAt: -1});


        // prepare data for excel
        const data = expense.map((item) => ({
            "category": item.category,
            "Amount": item.amount,
            "Date": item.date,
        }));

        const wb = xlsx.utils.book_new();
        const ws = xlsx.utils.json_to_sheet(data);
        xlsx.utils.book_append_sheet(wb, ws, "Income");
        xlsx.writeFile(wb, "income.xlsx");

        res.download("income_details.xlsx");
    } catch (error) {
        res.status(500).json({ message: "Error downloading excel", error: error.message });
    } 
}
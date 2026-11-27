
from flask import Flask, render_template, jsonify
import pyodbc
import pandas as pd

from sqlalchemy import create_engine
from urllib.parse import quote_plus

app = Flask(__name__)


connection_string = (
    "DRIVER={ODBC Driver 18 for SQL Server};"
    "SERVER=DESKTOP-8FOMUJC\\SQLEXPRESS;"
    "DATABASE=SalesDB;"
    "Trusted_Connection=yes;"
    "TrustServerCertificate=yes;"
)

connection_url = quote_plus(connection_string)
engine = create_engine(
    f"mssql+pyodbc:///?odbc_connect={connection_url}"
)

try:

    with engine.connect() as connection:

        print("Database Connected Successfully!")

except Exception as e:

    print("Connection Failed:", e)


query = "SELECT * FROM Sales"

df = pd.read_sql(query, engine)

total_unit_price=df["UnitPrice"].sum()
total_CostPrice_price=df["CostPrice"].sum()
total_quantity_sale=df["Quantity"].sum()
total_card_payment = df[df["PaymentMode"] == "Card"].shape[0]

df["SaleDate"] = pd.to_datetime(df["SaleDate"])
df["Month"] = df["SaleDate"].dt.month_name()
monthly_sales = df.groupby("Month").agg({
    "Quantity": "sum"
    
})
monthly_sales_month=monthly_sales.index.tolist()

monthly_sales_quantity=monthly_sales["Quantity"].tolist()

category= df.groupby("Category").agg({
    "Quantity": "sum"
})

category["Percentage"] = (
    category["Quantity"] /category["Quantity"].sum()
) * 100
category

list_of_category =category.index.to_list()

list_of_percentage_categories=category.iloc[:,1].values.tolist()

list_of_percentage_categories

@app.route("/")
def home():
    return render_template("index.html")

@app.route("/data")
def revenue():

    return jsonify({

        # KPI Data
        "total_revenue": float(total_unit_price),
        "Total_average": float(total_CostPrice_price),
        "profit":int(total_quantity_sale),

        "total_sale":int(total_card_payment),

        # Category Wise Chart Data
        "labels": list_of_category,

        "values":list_of_percentage_categories,
"months": monthly_sales_month,

"monthly_revenue": monthly_sales_quantity
    
    })

if __name__ == "__main__":
    app.run(debug=True)


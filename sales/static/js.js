
async function getRevenue() {

    const response = await fetch("/data");
    const data = await response.json();

    // KPI Cards
    document.getElementById("revenue").innerText =
        "₹" + data.total_revenue;

    document.getElementById("totalavg").innerText =
        "₹" + data.Total_average;
    document.getElementById("profit").innerText =
        "₹" + data.profit;
    document.getElementById("total_sale").innerText =
        "₹" + data.total_sale;
    // DONUT CHART
    const donutCtx = document.getElementById("categoryChart");

    new Chart(donutCtx, {

        type: "doughnut",

        plugins: [ChartDataLabels],

        data: {

            labels: data.labels,

            datasets: [{
                label: "Category Revenue",

                data: data.values,

                backgroundColor: [
                    "#3498db",
                    "#e74c3c",
                    "#2ecc71",
                    "#f1c40f"
                ],

                borderWidth: 2,
                borderColor: "white"
            }]
        },

        options: {

            responsive: true,
            maintainAspectRatio: false,

            plugins: {

                legend: {
                    position: "bottom"
                },

                datalabels: {

                    color: "white",

                    font: {
                        weight: "bold",
                        size: 12
                    },

                    formatter: function(value, context) {

                        const category =
                            context.chart.data.labels[context.dataIndex];

                        const revenue =
                            "₹" + value.toLocaleString("en-IN");

                        return [category, revenue];
                    }
                }
            }
        }
    });


    // LINE CHART
    const lineCtx = document.getElementById("revenueLineChart");

    new Chart(lineCtx, {

        type: "line",

        plugins: [ChartDataLabels],

        data: {

            labels: data.months,

            datasets: [{

                label: "Monthly Revenue",

                data: data.monthly_revenue,

                borderColor: "#3498db",

                backgroundColor: "rgba(52, 152, 219, 0.2)",

                borderWidth: 3,

                fill: true,

                tension: 0.4,

                pointRadius: 5,

                pointBackgroundColor: "#e74c3c"

            }]
        },

        options: {

            responsive: true,

            maintainAspectRatio: false,

            plugins: {

                legend: {
                    position: "top"
                },

                datalabels: {

                    display: true,

                    color: "#333",

                    formatter: function(value) {
                        return "₹" + value.toLocaleString("en-IN");
                    }
                }
            },

            scales: {

                y: {
                    beginAtZero: true,

                    title: {
                        display: true,
                        text: "Revenue (₹)"
                    }
                },

                x: {
                    title: {
                        display: true,
                        text: "Months"
                    }
                }
            }
        }
    });

}

getRevenue();




getRevenue();


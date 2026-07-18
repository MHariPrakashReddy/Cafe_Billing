function DashboardCard({ title, value, icon, color }) {

    return (

        <div className="col-lg-4 col-md-6">

            <div className={`dashboard-card ${color}`}>

                <div className="card-icon">

                    {icon}

                </div>


                <div className="card-content">

                    <h6>
                        {title}
                    </h6>


                    <h2>
                        {value}
                    </h2>

                </div>

            </div>

        </div>

    );

}


export default DashboardCard;
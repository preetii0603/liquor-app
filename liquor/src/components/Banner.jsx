import React from "react";

const Banner = () => {
    return (
        <>
            {/* banner */}
            <div className="container-fluid p-0">
                <div className="row text-white text-center g-0">

                    {/* 1 */}
                    <div className="col-12 col-md-4 py-5 bg-danger">
                        <i className="fas fa-headset fa-2x fa-md-3x mb-3"></i>
                        <h5 className="fw-bold">ONLINE SUPPORT 24/7</h5>
                        <p className="px-3 px-md-5 small">
                            A small river named Duden flows by their place and supplies it with the necessary regelialia.
                        </p>
                    </div>

                    {/* 2 */}
                    <div className="col-12 col-md-4 py-5 bg-danger">
                        <i className="fas fa-money-bill-wave fa-2x fa-md-3x mb-3"></i>
                        <h5 className="fw-bold">MONEY BACK GUARANTEE</h5>
                        <p className="px-3 px-md-5 small">
                            A small river named Duden flows by their place and supplies it with the necessary regelialia.
                        </p>
                    </div>

                    {/* 3 */}
                    <div className="col-12 col-md-4 py-5 bg-danger">
                        <i className="fas fa-truck fa-2x fa-md-3x mb-3"></i>
                        <h5 className="fw-bold">FREE SHIPPING & RETURN</h5>
                        <p className="px-3 px-md-5 small">
                            A small river named Duden flows by their place and supplies it with the necessary regelialia.
                        </p>
                    </div>

                </div>
            </div>
        </>
    );
};
export default Banner;
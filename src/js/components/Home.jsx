import React from "react";
import Navbar from "./Navbar";
import Jumbotron from "./Jumbotron";
import Card from "./Card";
import Footer from "./Footer";

const Home = () => {
    return (
        <div className="d-flex flex-column min-vh-100">
            <Navbar />
            
            <div className="container flex-grow-1 py-5">
                <Jumbotron />
                
                <div className="row text-center">
                    
                    <div className="col-lg-3 col-md-6 mb-4">
                        <Card 
                            title="Card Title 1" 
                            text="Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sapiente esse necessitatibus neque." 
                            imageUrl="https://picsum.photos/id/10/500/325" 
                        />
                    </div>

                    
                    <div className="col-lg-3 col-md-6 mb-4">
                        <Card 
                            title="Card Title 2" 
                            text="Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum." 
                            imageUrl="https://picsum.photos/id/20/500/325" 
                        />
                    </div>

                    
                    <div className="col-lg-3 col-md-6 mb-4">
                        <Card 
                            title="Card Title 3" 
                            text="Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat." 
                            imageUrl="https://picsum.photos/id/30/500/325" 
                        />
                    </div>

                    
                    <div className="col-lg-3 col-md-6 mb-4">
                        <Card 
                            title="Card Title 4" 
                            text="Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur." 
                            imageUrl="https://picsum.photos/id/40/500/325" 
                        />
                    </div>
                </div>
            </div>

            <Footer />
        </div>
    );
};

export default Home;
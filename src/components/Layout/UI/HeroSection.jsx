
export const HeroSection = () =>{
    return(
    <main className="hero-section main">
                <div className="container grid grid-two-cols">
                    <div className="hero-content">
    <h1 className="heading-xl">
        Explore the world, One Country at a Time.
        </h1>
        <div id="paragraph">
            <p>Discover the history , cultue, and beauty of every nation. Sort,
                search, and filter through countries to find the details you
    
            </p>
            <button className="btn btn-darken btn-inline bg-white-box">
                Start Exploring 
            </button>
        </div>
                    </div>
                    <div id="hero-image">
                        <img src="https://images.pexels.com/photos/1046170/pexels-photo-1046170.jpeg?auto=compress&cs=tinysrgb&w=600&lazy=load" alt="" className="banner-image" />
                    </div>
                </div>
            </main>
    );
    
    }
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { About, Contact, Home, Navbar, Location, StarsCanvas } from './components';
import heroImage from './assets/Logo.jpeg';  // Import your image here

const App = () => {
    return (
        <BrowserRouter>
            <Routes>
                <Route
                    path="/"
                    element={
                        <div className="relative z-0 bg-[#000000]">
                            <div className="bg-hero-pattern bg-cover bg-no-repeat bg-center">
                                <Navbar />
                                <div
                                    style={{
                                        backgroundImage: `url(${heroImage})`,
                                        backgroundPosition: 'center 65%',
                                        backgroundRepeat: 'no-repeat',
                                        backgroundSize: '30%',
                                    }}
                                    className="bg-cover sm:bg-contain md:bg-cover"
                                >
                                    <Home />
                                </div>
                            </div>
                             <About />
                            <Location />
                            {/* <Works />*/}
                            {/* <div className="relative z-0">
                                <Contact />
                                <Footer />
                            </div> */}
                        </div>
                    }
                />
            </Routes>
        </BrowserRouter>
    );
}

export default App
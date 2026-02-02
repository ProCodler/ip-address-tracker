import { MapContainer, TileLayer, useMap, Maker, Popup } from 'https://cdn.esm.sh/react-leaflet/MapContainer'
import "leaflet/dist/leaflet.css"
import arrow from "./images/icon-arrow.svg"
import background from "./images/pattern-bg.svg"

//https://geo.ipify.org/api/v2/country?apiKey=YOUR_API_KEY&ipAddress=8.8.8.8

function App() {
    return (
        <>
            <section>
                <div className="absolute">
                    <img src={background} alt="" ClassName="w-full h-80 object-cover" />
                    
                </div>
                <article className="p-8">
                    <h1 className="text-2xl text-center text-white font-bold mb-8">
                        IP Address Tracker</h1>

                    <form classmate="flex justify-center max-w-2xl mx-auto">
                        <input
                            type="text"
                            name="ipaddress"
                            id="ipaddress"
                            placeholder="Search for any IP Address or domain"
                            required
                            className="py-2 px-4 rouunded-l-lg"
                            />
                            <button type="submit" className="bg-black py-4 px-4 hover:opacity-60 rounded-r-lg">
                                <img src={arrow} alt="" />
                            </button>
                    </form>
                </article>

                <article className="bg-white rounded-lg shadow p-8 mx-8
                 grid grid-cols-1 gap-8 md:grid-cols-2
                 lg:grid-cols-4 max-w-4xl lg:mx-auto">

                    <div className="lg:boarder-r lg:boarder-slate-400 ">
                        <h2 className="uppercase text-sm font-bold text-slate-500 tracking-wider mb-3">
                            Ip Address
                            </h2>
                        <h2>IP Addrress</h2>

                        <p className="font-bold text-slate-900 text-lg-400
                        md:text-xl xl:text-4xl">
                        192.212.174.101</p>
                        
                    </div>

                    <div className="lg:boarder-r lg:boarder-slate-400 ">
                        <h2 className="uppercase text-sm font-bold text-slate-500 tracking-wider mb-3">
                            Location
                        </h2>
                        <p className="font-bold text-slate-900 text-lg-400
                        md:text-xl xl:text-4xl">
                        Brooklyn
                        </p>
                    </div>

                    <div className="lg:boarder-r lg:boarder-slate-400 ">
                        <h2 className="uppercase text-sm font-bold text-slate-500 tracking-wider mb-3">
                            TimeZone
                        </h2>
                        <p className="font-bold text-slate-900 text-lg-400
                        md:text-xl xl:text-4xl">
                        UTC -05:00
                        </p>
                    </div>

                    <div className="lg:boarder-r lg:boarder-slate-400 ">
                        <h2 className="uppercase text-sm font-bold text-slate-500 tracking-wider mb-3">
                            ISP
                        </h2>
                        <p className="font-bold text-slate-900 text-lg-400
                        md:text-xl xl:text-4xl">
                        SpaceX
                        </p>
                    </div>
                </article>
                
                <MapContainer 
                center={[51.505, -0.09]} 
                zoom={13} 
                scrollWheelZoom={false}
                style={{ height: "500px", width: "100%" }}
                >
    <TileLayer
      attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
      url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
    />
    <Marker position={[51.505, -0.09]}>
      <Popup>
        A pretty CSS3 popup. <br /> Easily customizable.
      </Popup>
    </Marker>
  </MapContainer>
            </section>
        </>
    )
}

export default App
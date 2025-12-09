import star from "./assets/image/icon-star.svg";
import colton from "./assets/image/image-colton.jpg";
import irene from "./assets/image/image-irene.jpg";
import anne from "./assets/image/image-anne.jpg";
import pt from "./assets/image/bg-pattern-top-desktop.svg";
import pb from "./assets/image/bg-pattern-bottom-desktop.svg";
import "./App.css";

function App() {
  return (
    <>
      <div className=" bg-[#ffffffff] relative w-screen h-screen min-[1440px]:flex min-[1400px]:flex-col min-[1440px]:justify-center min-[1440px]:py-30 min-[1440px]:px-37 shadow-[100px]">
        
        <div className="bg-white  shadow-2xl ">
          

          <div className=" min-[1440px]:flex min-[1400px]:flex-row min-[1440px]:gap-20">
            <div className="flex flex-col justify-center items-center min-[1400px]:">
              <div
                className="text-center text-3xl  font-bold font-spartan text-[#502050ff] 
                leading-6 pt-10 pb-5 px-15 min-[1400px]:text-6xl min-[1400px]:leading-13 min-[1440px]:text-start min-[1440px]:px-7"
              >
                10,000+ of our users love our product.
              </div>
              <div className="text-center font-semibold font-spartan px-8 pb-6 text-[#937b92ff] min-[1400px]:text-start min-[1400px]: min-[1440px]:text-xl">
                We only provide great products combined with excellent customer
                service. See what our satisfied customers are saying about our
                services.
              </div>
            </div>
            <div className="w-full flex flex-col justify-center items-center gap-3 pb-5 min-[1440px]:w-250">
              <div className="min-[1440px]:flex min-[1440px]:w-full min-[1440px]:justify-start">
                <div className=" flex flex-col bg-[#f7f2f7ff] w-80 h-15 rounded-sm min-[1440px]:flex-row min-[1400px]:items-center min-[1440px]:gap-2 min-[1440px]:justify-center ">
                  <div className="flex flex-row justify-center items-center py-2 gap-2">
                    <img src={star} alt="" className="" />
                    <img src={star} alt="" className="" />
                    <img src={star} alt="" className="" />
                    <img src={star} alt="" className="" />
                    <img src={star} alt="" className="" />
                  </div>
                  <div className="text-center font-bold font-spartan text-[#502050ff]">
                    Rated 5 Stars in Reviews
                  </div>
                </div>
              </div>
              <div className=" flex flex-col bg-[#f7f2f7ff] w-80 h-15 rounded-sm  ">
                <div className="flex flex-row justify-center items-center py-2 gap-2">
                  <img src={star} alt="" className="" />
                  <img src={star} alt="" className="" />
                  <img src={star} alt="" className="" />
                  <img src={star} alt="" className="" />
                  <img src={star} alt="" className="" />
                </div>
                <div className="text-center font-bold font-spartan text-[#502050ff]">
                  Rated 5 Star in Report Guru
                </div>
              </div>
              <div className="min-[1440px]:flex min-[1440px]:w-full min-[1440px]:justify-end">
                <div className=" flex flex-col bg-[#f7f2f7ff] w-80 h-15 rounded-sm  ">
                  <div className="flex flex-row justify-center items-center py-2 gap-2">
                    <img src={star} alt="" className="" />
                    <img src={star} alt="" className="" />
                    <img src={star} alt="" className="" />
                    <img src={star} alt="" className="" />
                    <img src={star} alt="" className="" />
                  </div>
                  <div className="text-center font-bold font-spartan text-[#502050ff]">
                    Rated 5 Star in BestTech
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div className="flex flex-col justify-center items-center gap-5 pb-10 min-[1440px]:flex-row min-[1440px]:justify-around  min-[1440px]:h-100">
            <div className="min-[1440px]:flex min-[1440px]:self-start">
              <div className="flex flex-col justify-start  bg-[#502050ff] w-80 p-9 rounded-xl ">
                <div className="flex flex-row  gap-6">
                  <img src={colton} alt="" className="rounded-full w-14" />
                  <div className="flex flex-col justify-start">
                    <p className="font-bold font-spartan text-lg text-white text-start">
                      Colton Smith
                    </p>
                    <p className="font-bold font-spartan text-lg text-[#ee68a4ff] text-start">
                      Verified Buyer
                    </p>
                  </div>
                </div>
                <div className="text-start text-white  font-spartan pt-5">
                  "We needed the some printed design as the one wehad ordered a
                  week prier. Not only ded they find the original order, but we
                  also received it in time. Excellent!"
                </div>
              </div>
            </div>
            <div className=" min-[1440px]:flex min-[1440px]:items-center">
              <div className="flex flex-col justify-start  bg-[#502050ff] w-80 p-9 rounded-xl">
                <div className="flex flex-row  gap-6">
                  <img src={irene} alt="" className="rounded-full w-14" />
                  <div className="flex flex-col justify-start">
                    <p className="font-bold font-spartan text-lg text-white text-start">
                      Irene Roberts
                    </p>
                    <p className="font-bold font-spartan text-lg text-[#ee68a4ff] text-start">
                      Verified Buyer
                    </p>
                  </div>
                </div>
                <div className="text-start text-white  font-spartan pt-5">
                  "Customer service is always excellent and very quick turn
                  around. Completely delighted with the simplicity of the
                  purchase and the speed of delivery."
                </div>
              </div>
            </div>
            <div className=" min-[1440px]:flex min-[1440px]:self-end">
              <div className="flex flex-col justify-start  bg-[#502050ff] w-80 p-9 rounded-xl">
                <div className="flex flex-row  gap-6">
                  <img src={anne} alt="" className="rounded-full w-14" />
                  <div className="flex flex-col justify-start">
                    <p className="font-bold font-spartan text-lg text-white text-start">
                      Colton Smith
                    </p>
                    <p className="font-bold font-spartan text-lg text-[#ee68a4ff] text-start">
                      Verified Buyer
                    </p>
                  </div>
                </div>
                <div className="text-start text-white  font-spartan pt-5">
                  "Put an order with this company and can only praise them for
                  the very high standard. Will definitely use them again and
                  recommend them to everyone!"
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

export default App;

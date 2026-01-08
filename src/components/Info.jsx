

function Info(){
    return (
      <div className="bg-white p-30 ">
        <div className="text-[60px] block w-[600px] leading-15">
          The global platform for commerce
        </div>
        <div className="flex gap-8 mt-15 bg-white">
          <div className="flex-1 bg-[#e7e1e1]  text-[35px] p-10 rounded-2xl">
            $1.1+ trillion
            <p className="text-lg opacity-40">
              Total sales through Shopify worldwide
            </p>
          </div>
          <div className="flex-1 bg-[#e7e1e1] text-[35px] p-10 rounded-2xl">
            175+ countries
            <p className="text-lg opacity-40">
              With businesses powered by Shopify
            </p>
          </div>
        </div>
        <div className="mt-15 text-[60px] block">
          Build with help by your side
        </div>
        <div className="flex justify-between mt-20">
          <div>
            <img src="" alt="" />
            <p className="text-3xl mb-3">24/7 support</p>
            <h2 className="w-[250px] opacity-40 text-lg">Our support staff and virtual help assistant are here to help</h2>
          </div>

          <div>
            <img src="" alt="" />
            <p className="text-3xl mb-3">16K+ apps</p>
            <h2 className="w-[250px] opacity-40 text-lg">For whatever extra functionality your business might need.</h2>
          </div>

          <div>
            <img src="" alt="" />
            <p className="text-3xl mb-3">Online courses</p>
            <h2 className="w-[250px] opacity-40 text-lg">Lessons and tips from experts to help you succeed.</h2>
          </div>

          <div>
            <img src="" alt="" />
            <p className="text-3xl mb-3">Shopify Partners</p>
            <h2 className="w-[250px] opacity-40 text-lg">Do more with commerce's largest network of partners.</h2>
          </div>
        </div>
      </div>
    );
}

export default Info;
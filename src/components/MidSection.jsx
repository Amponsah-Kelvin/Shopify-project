

function MidSection(){
    return (
      <div className="text-center bg-[rgb(236,234,231)] p-20">
        <h2 className="text-[50px] text-balance font-[Inter-Variable,Helvetica, Arial]">
          Join millions growing with Shopify
        </h2>
        <label for="email"></label>
        <input
          className="bg-white p-3 mt-4 w-[600px] rounded-full"
          type="email"
          id="email"
          placeholder="Enter your email address"
          autoComplete="email"
        ></input>
        <p className="mt-3 opacity-40">You agree to receive Shopify marketing calls</p>
      </div>
    );
}

export default MidSection



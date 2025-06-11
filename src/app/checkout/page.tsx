import CardRight from "@/components/checkout/CardRight";
import Form from "@/components/checkout/Form";

const CheckoutPage = () => {
 return (
  <section className="relative">
   <div className="container flex flex-col lg:flex-row gap-10">
    <Form />
    <CardRight />
   </div>
  </section>
 );
};

export default CheckoutPage;

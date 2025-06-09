"use client";

import InputWithLabel from "@/components/InputWithLabel";
import { Form, FormField } from "@/components/ui/form";
import { useForm } from "react-hook-form";

const ProfilePage = () => {
 const form = useForm();
 return (
  <div>
   <h3>Profile</h3>
   <div>
    <Form {...form}>
     <form action="">
      <FormField
       control={form.control}
       name="name"
       render={({ field }) => (
        <InputWithLabel label="Full Name" id="name" {...field} />
       )}
      />
      <FormField
       control={form.control}
       name="email"
       render={({ field }) => (
        <InputWithLabel label="Email" id="email" type="email" {...field} />
       )}
      />
      <FormField
       control={form.control}
       name="date"
       render={({ field }) => (
        <InputWithLabel
         label="Date of birth"
         id="date"
         type="date"
         field={field}
         {...field}
        />
       )}
      />
     </form>
    </Form>
   </div>
  </div>
 );
};

export default ProfilePage;

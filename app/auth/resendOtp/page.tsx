'use client'

import * as yup from 'yup';
import { AxiosInstanse } from "@/api/axios/axios"
import { endpoints } from "@/api/endpoints/endpoints"
import { Button } from "@/components/ui/button"
import {
  Field,
 
  FieldGroup,
  FieldLabel,
} from "@/components/ui/field"
import { Input } from "@/components/ui/input"


import { yupResolver } from "@hookform/resolvers/yup"

import { useForm } from "react-hook-form"
import { useRouter } from 'next/navigation';
import { Router } from 'lucide-react';

export const Schema = yup.object({
  

  email: yup.string().email().required(),


 


});


function ResendOtp() {

   const {
          register,
          handleSubmit,
          control,
          formState: {  isSubmitting, errors },
        } = useForm({
          resolver: yupResolver(Schema),
          defaultValues:{
        
         email: '',
      
         
          }
        })
 const onSubmit = async (data) =>{
        const payload = {
            
            
      identifier: data.email,
    
    
    }
     console.log(payload);
     
    try {
        const response = await AxiosInstanse.post(endpoints.auth.resendOtp, payload)
        console.log(response);
        
        if (response?.data?.success === true) {
            
            console.log('resend otp sent Successfully ');
        //  router.push('/cms/dashboard')
        Router.push('/auth/verifyOtp')
        }
    } catch (error) {
         console.log('resend page error', error);
         
    }
    
    
        }

  return (
   <>
   
<div className=' flex justify-center items-center mt-4'> 
          <form onSubmit={handleSubmit(onSubmit)} className="w-full max-w-sm">
      <FieldGroup>
        

       
        <Field>
          <FieldLabel htmlFor="form-email">Email</FieldLabel>
          <Input 
          {...register('email')}
          id="form-email" type="email" placeholder="john@example.com"
           aria-invalid={errors.email? 'true': 'false'}
           disabled={isSubmitting}
          />
         {errors.email && (<p className=" textsm mt-1 text-red-500">{errors.email.message}</p>)}
        </Field>
       
       
        
        <Field orientation="horizontal">
        
          <Button type="submit" disabled={isSubmitting}> {isSubmitting ? 'Submitting....': ' Submit'} </Button>
        </Field>
      </FieldGroup>
    </form>
    </div>
   </>
  )
}

export default ResendOtp
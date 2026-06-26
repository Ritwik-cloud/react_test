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

export const Schema = yup.object({
  

  email: yup.string().email().required(),


  password: yup.string().required(),


});


function LogIn() {
 const router = useRouter()
      const {
        register,
        handleSubmit,
        control,
        formState: {  isSubmitting, errors },
      } = useForm({
        resolver: yupResolver(Schema),
        defaultValues:{
      
       email: '',
       password:'',
       
        }
      })
    
      const onSubmit = async (data) =>{
        const payload = {
            
            
      identifier: data.email,
    
     password: data.password,
    
    }
     console.log(payload);
     
    try {
        const response = await AxiosInstanse.post(endpoints.auth.logIn, payload)
        console.log(response);
        
        if (response?.data?.success === true) {
            
            console.log('login Successfully ');
         router.push('/cms/dashboard')
        }
    } catch (error) {
         console.log('login page error', error);
         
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
       
        <Field>
          <FieldLabel htmlFor="form-password">password</FieldLabel>
          <Input {...register('password')} disabled={isSubmitting} id="form-password" type="text" placeholder="enter password"   aria-invalid={errors.password? 'true': 'false'}  />
          
            {errors.password && (<p className=" textsm mt-1 text-red-500">{errors.password.message}</p>)}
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

export default LogIn
'use client'

import { Controller, useForm } from "react-hook-form"
import {
  InputOTP,
  InputOTPGroup,
  InputOTPSeparator,
  InputOTPSlot,
} from "@/components/ui/input-otp"
import { AxiosInstanse } from "@/api/axios/axios"
import { endpoints } from "@/api/endpoints/endpoints"
import { yupResolver } from "@hookform/resolvers/yup"
import { useRouter } from "next/navigation"
import * as yup from 'yup';
import { Button } from "@/components/ui/button"
import Link from "next/link"

export const Schema = yup.object({
  otp: yup.string().min(3, ' otp must be at least 6 characters').required(),
  



 
});


function VerifyOtp() {
    const router = useRouter()
       const {
        register,
        handleSubmit,
        control,
        formState: {  isSubmitting, errors },
      } = useForm({
        resolver: yupResolver(Schema),
        defaultValues:{
      
      
       otp:''
     
        }
      })
    

  const onSubmit = async (data) =>{
    const userEmail = localStorage.getItem('userEmail')
    const payload = 
       {
  identifier: userEmail,
  otp: data.otp
}

 console.log(payload);
 
try {
    const response = await AxiosInstanse.post(endpoints.auth.verifyOtp, payload)
    console.log(response);
    
    if (response?.data?.success === true) {
       
        console.log('otp verified Successfully ');
        router.push('/auth/login')
        
    }
} catch (error) {
     console.log('verifyOtp page error', error);
     
}


    }


  return (
 <>


    

                <div className=' flex justify-center items-center mt-4'>
                 <form onSubmit={handleSubmit(onSubmit)} >
 <Controller
   control={control}
   name="otp"
      render={({field})=>(
     <InputOTP {...register('otp')} value={field.value} onChange={field.onChange} maxLength={6}>
      <InputOTPGroup>
        <InputOTPSlot index={0} />
        <InputOTPSlot index={1} />
      </InputOTPGroup>
      <InputOTPSeparator />
      <InputOTPGroup>
        <InputOTPSlot index={2} />
        <InputOTPSlot index={3} />
      </InputOTPGroup>
      <InputOTPSeparator />
      <InputOTPGroup>
        <InputOTPSlot index={4} />
        <InputOTPSlot index={5} />
      </InputOTPGroup>
    </InputOTP>
                )}
/>



  {errors.otp && (<p>{errors.otp.message}</p>)}
                <Button className=' mt-4' type="submit" disabled={isSubmitting}> {isSubmitting ? 'Verifying....': ' Verify Otp'} </Button>



 
                <Link href={'/auth/resendOtp'} className=' mt-4'> Resend Otp</Link>

                 </form>
                </div>

  


  


 </>



  )
}

export default VerifyOtp
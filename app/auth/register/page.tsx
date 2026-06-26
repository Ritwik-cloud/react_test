'use client'
import { AxiosInstanse } from "@/api/axios/axios"
import { endpoints } from "@/api/endpoints/endpoints"
import { Button } from "@/components/ui/button"
import {
  Field,
  FieldDescription,
  FieldGroup,
  FieldLabel,
} from "@/components/ui/field"
import { Input } from "@/components/ui/input"
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"

import { yupResolver } from "@hookform/resolvers/yup"
import { useRouter } from "next/navigation"
import { Controller, useForm } from "react-hook-form"
import * as yup from 'yup';


export const Schema = yup.object({
  firstName: yup.string().min(3, 'firstName must be at least 3 characters').required(),
  lastName: yup.string().min(3, 'lastName must be at least 3 characters').required(),

  email: yup.string().email().required(),
  phone:yup.string().required(),
  dob: yup.string().required(),

  gender: yup
    .string()
    .required("Gender is required"),

  password: yup.string().required(),

  confirmPassword: yup
    .string()
    .oneOf([yup.ref("password")], "Passwords must match")
    .required(),
});


function RegisterPage() {
    const router = useRouter()
  const genders = [
    { label: "Male", value: "M" },
    { label: "Female", value: "F" },
    { label: "Others", value: "Others" },
  ]
    const {
    register,
    handleSubmit,
    control,
    formState: {  isSubmitting, errors },
  } = useForm({
    resolver: yupResolver(Schema),
    defaultValues:{
   firstName: '',
   lastName: '',
   email: '',
   phone: '',
   dob: '',
   password:'',
   confirmPassword:''
    }
  })

  const onSubmit = async (data) =>{
    const payload = {
         first_name: data.firstName ,
  last_name: data.lastName ,
          phone: data.phone,
  email: data.email,

 password: data.password,
   dob: data.dob,
  gender:data.gender ,
 confirm_password: data.confirmPassword
}
 console.log(payload);
 
try {
    const response = await AxiosInstanse.post(endpoints.auth.register, payload)
    console.log(response);
    
    if (response?.data?.success === true) {
        localStorage.setItem('userEmail', data.email)
        console.log('registered Successfully ');
        router.push('/auth/verifyOtp')
        
    }
} catch (error) {
     console.log('register page error', error);
     
}


    }
  

  return (
    <>
    <div className=' flex justify-center items-center mt-4'>
          <form onSubmit={handleSubmit(onSubmit)} className="w-full max-w-sm">
      <FieldGroup>
        <Field>
          <FieldLabel htmlFor="form-firstName">First Name</FieldLabel>
          <Input
          {...register('firstName')}
            id="form-firstName"
            type="text"
            placeholder="Enter Your First Name"
            aria-invalid={errors.firstName? 'true': 'false'}
          />
          {errors.firstName && (<p className=" textsm mt-1 text-red-500">{errors.firstName.message}</p>)}
        </Field>


          <Field>
          <FieldLabel htmlFor="form-lastName">last Name</FieldLabel>
          <Input
          {...register('lastName')}
            id="form-lastName"
            type="text"
            placeholder="Enter Your Last Name"
            aria-invalid={errors.lastName? 'true': 'false'}
          />
           {errors.lastName && (<p className=" textsm mt-1 text-red-500">{errors.lastName.message}</p>)}
        </Field>


        <Field>
          <FieldLabel htmlFor="form-email">Email</FieldLabel>
          <Input 
          {...register('email')}
          id="form-email" type="email" placeholder="john@example.com"
           aria-invalid={errors.email? 'true': 'false'}
          />
         {errors.email && (<p className=" textsm mt-1 text-red-500">{errors.email.message}</p>)}
        </Field>
        <div className="grid grid-cols-2 gap-4">
          <Field>
            <FieldLabel htmlFor="form-phone">Phone</FieldLabel>
            <Input
              {...register('phone')}
            id="form-phone" type="tel" placeholder="+1 (555) 123-4567"  aria-invalid={errors.phone? 'true': 'false'}/>
         {errors.phone && (<p className=" textsm mt-1 text-red-500">{errors.phone.message}</p>)}
          </Field>
           <Field>
            <FieldLabel htmlFor="form-dob">Date of birth</FieldLabel>
            <Input
             {...register('dob')}
            id="form-dob" type="date"   aria-invalid={errors.dob? 'true': 'false'} />
                {errors.dob && (<p className=" textsm mt-1 text-red-500">{errors.dob.message}</p>)}
          </Field>

        <Field>
            <FieldLabel htmlFor="form-gender">gender</FieldLabel>
            <Controller
              control={control}
              name="gender"
              render={({field})=>(
   <Select items={genders} value={field.value} onValueChange={field.onChange}>
              <SelectTrigger id="form-gender">
                <SelectValue placeholder='select gender' />
              </SelectTrigger>
              <SelectContent>
                <SelectGroup>
                  {genders.map((gender) => (
                    <SelectItem key={gender.value} value={gender.value}>
                      {gender.label}
                    </SelectItem>
                  ))}
                </SelectGroup>
              </SelectContent>
            </Select>
              )}
            />

            {errors.gender && (<p className=" textsm mt-1 text-red-500">{errors.gender.message}</p>)}
         
          </Field>

        </div>
        <Field>
          <FieldLabel htmlFor="form-password">password</FieldLabel>
          <Input {...register('password')} id="form-password" type="text" placeholder="enter password"   aria-invalid={errors.password? 'true': 'false'}  />
          
            {errors.password && (<p className=" textsm mt-1 text-red-500">{errors.password.message}</p>)}
        </Field>
         <Field>
          <FieldLabel htmlFor="form-confirmPassword"> Confirm Password</FieldLabel>
          <Input {...register('confirmPassword')} id="form-confirmPassword" type="text" placeholder="enter confirmPassword"    aria-invalid={errors.confirmPassword? 'true': 'false'} />
          
            {errors.confirmPassword && (<p className=" textsm mt-1 text-red-500">{errors.confirmPassword.message}</p>)}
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

export default RegisterPage
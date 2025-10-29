'use client';
import React, {useEffect, useState} from 'react';

import ComponentCard from '../../../atoms/common/ComponentCard';
import Form from '../Form';
import Input from '../input/InputField';
import Button from '../../../atoms/ui/button/Button';
import Label from '../Label';

import {ResponseAPI} from '@/lib/commons/interfaces/http.interface';

import {fetchUser, signUp, updateUser} from '@/api/user.api';
import {EyeCloseIcon, EyeIcon} from '../../../../../public/icons';
import {IUser} from '@/lib/commons/interfaces/user.interface';
import Select from '../Select';
import {amenities} from '@/lib/commons/const/amenities.const';
import {roleOptions} from '@/lib/commons/const/user.const';

type UpdateProps = {
  username: any;
};

const FormUpdateUser: React.FC<UpdateProps> = ({username}) => {
  const [error, setError] = useState('');

  //list interface
  const [userId, setUserId] = useState('');
  const [email, setEmail] = useState('');
  const [phoneNumber, setPhoneNumber] = useState('');
  const [firstName, setFirstName] = useState('');
  const [lastName, setLastName] = useState('');
  // const [profilePicture, setProfilePicture] = useState('');
  const [address, setAddress] = useState<any>();
  const [role, setRole] = useState<string | any>();

  //   const [joinDate, setJoinDate] = useState('');

  useEffect(() => {
    async function getUser() {
      const resp: ResponseAPI<IUser> = await fetchUser(username);

      if (resp.data) {
        const user = resp.data;

        setUserId(user.id.toString());
        setEmail(user.email);
        setPhoneNumber(user.phone_number);
        setFirstName(user.first_name);
        setLastName(user.last_name);
        // if (user.profile_picture) {
        //   setProfilePicture(user.profile_picture);
        // }
        setRole(user.role);
        setAddress(user.address);
      }
    }

    getUser();
  }, [username]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    const data: IUser = {
      id: Number(userId),
      username,
      email,
      phone_number: phoneNumber,
      first_name: firstName,
      last_name: lastName,
      // profile_picture: profilePicture,
      role,
      address,
    };

    try {
      const submitForm: ResponseAPI<IUser> = await updateUser(data);

      if (submitForm.error) {
        setError('Submit Gagal ' + submitForm.error_data[0].message);
      } else {
        window.location.href = '/user';
      }
    } catch (error: any) {
      console.log('ee', error);

      setError('Tidak dapat terhubung ke server ');
    }
  };

  return (
    <ComponentCard title="Update User">
      <Form onSubmit={handleSubmit}>
        {error && (
          <div className="mb-4 p-3 bg-red-100 text-red-800 rounded-lg">
            {error}
          </div>
        )}

        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
          <div>
            <Label className="mb-4">Username</Label>
            <Input
              type="text"
              placeholder="username"
              defaultValue={username}
              disabled
              // onChange={e => setUsername(e.target.value)}
            />
          </div>

          <div>
            <Label className="mb-4">email</Label>
            <Input
              type="email"
              placeholder="email"
              defaultValue={email}
              onChange={e => setEmail(e.target.value)}
            />
          </div>

          <div>
            <Label className="mb-4">First Name</Label>
            <Input
              type="text"
              placeholder="first name"
              defaultValue={firstName}
              onChange={e => setFirstName(e.target.value)}
            />
          </div>

          <div>
            <Label className="mb-4">Last Name</Label>
            <Input
              type="text"
              placeholder="last name"
              defaultValue={lastName}
              onChange={e => setLastName(e.target.value)}
            />
          </div>

          <div>
            <Label className="mb-4">Phone Number</Label>
            <Input
              type="text"
              placeholder="phone number"
              defaultValue={phoneNumber}
              onChange={e => setPhoneNumber(e.target.value)}
            />
          </div>

          <div>
            <Label className="mb-4">Role</Label>
            <Select
              options={roleOptions}
              placeholder="Select an option"
              onChange={e => setRole(e.valueOf())}
              className="dark:bg-dark-900"
            />
          </div>

          <div>
            <Label className="mb-4">Address</Label>
            <Input
              type="text"
              placeholder="adress"
              defaultValue={address}
              onChange={e => setAddress(e.target.value)}
            />
          </div>

          <div className="col-span-full mt-15">
            <Button className="w-full" size="sm">
              Submit
            </Button>
          </div>
        </div>
      </Form>
    </ComponentCard>
  );
};

export default FormUpdateUser;

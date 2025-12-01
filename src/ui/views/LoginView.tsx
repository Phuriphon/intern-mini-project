import React from 'react';
import { useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import * as yup from 'yup';
import { LoginViewModel } from '../../viewmodels/LoginViewModel';

type Props = {
  viewModel: LoginViewModel;
  onSuccess: (token: string) => void;
};

const schema = yup.object({
  username: yup.string().required('Username is required'),
  password: yup.string().required('Password is required'),
});

export default function LoginView({ viewModel, onSuccess }: Props): JSX.Element {
  const { register, handleSubmit, formState } = useForm({
    resolver: yupResolver(schema),
  });

  const onSubmit = async (data: { username: string; password: string }) => {
    const ok = await viewModel.login(data.username, data.password);
    if (ok && viewModel.token) onSuccess(viewModel.token);
  };

  return (
    <div className="max-w-md mx-auto bg-white p-6 rounded shadow">
      <h2 className="text-lg font-medium mb-4">Login</h2>
      <form onSubmit={handleSubmit(onSubmit)}>
        <div className="mb-3">
          <label className="block text-sm mb-1">Username</label>
          <input className="w-full border px-3 py-2 rounded" {...register('username')} />
          <p className="text-red-500 text-sm mt-1">
            {formState.errors.username?.message as string}
          </p>
        </div>
        <div className="mb-3">
          <label className="block text-sm mb-1">Password</label>
          <input
            type="password"
            className="w-full border px-3 py-2 rounded"
            {...register('password')}
          />
          <p className="text-red-500 text-sm mt-1">
            {formState.errors.password?.message as string}
          </p>
        </div>
        <div className="text-right">
          <button className="bg-blue-600 text-white px-4 py-2 rounded" type="submit">
            Login
          </button>
        </div>
      </form>
    </div>
  );
}

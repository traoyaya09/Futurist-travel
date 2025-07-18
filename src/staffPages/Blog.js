import { useState } from 'react';
import 'react-toastify/dist/ReactToastify.css';
import clsx from 'clsx';
import ManageBlog from "../components/ManageBlog"


const Blog = () => {
  const [selected, setSelected] = useState('packages');

  // const del =  axios.delete("http://localhost:8888/packages/delete")

  return (
    <div className="grid  content-start w-full min-h-screen  bg-white text-black relative">
      <div className="flex justify-start content-start w-full bg-gray-400 h-[150px] p-5">
        <button
          onClick={() => setSelected('manage')}
          className={
            clsx("rounded-md shadow-md p-5 font-bold m-5",
              {
                'bg-purple-700 text-white': selected === 'packages',
                'bg-black text-white': selected !== 'packages'
              }
            )
          }
        >
          Manage Blogs
        </button>
      </div>
      <div className="grid w-full p-5 ">
        <ManageBlog />
      </div>
    </div>
  );
};

export default Blog;

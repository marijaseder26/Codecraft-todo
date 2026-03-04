import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faTrash, faPen } from '@fortawesome/free-solid-svg-icons';
import { useForm } from 'react-hook-form';

const MainLayout = () => {
  const { handleSubmit } = useForm();
  const onSubmit = (data: any) => {
    console.log('Podaci sa forme:', data);
  };
  return (
    <div className="bg-blue-200 p-10 rounded-xl text-center m-5 w-1/2 mx-auto gap-4">
      <div className="bg-white p-4 rounded-lg shadow flex justify-between items-center gap-4">
        <div className="flex flex-col text-center flex-1">
          <form
            onSubmit={handleSubmit(onSubmit)}
            className="p-4 max-w-md mx-auto"
          >
            <div className="flex items-center gap-4">
              <input
                type="checkbox"
                className="w-5 h-5 text-blue-600 bg-white border border-gray-300 rounded focus:ring-blue-500"
              />
            </div>
          </form>
          <h3 className="text-lg font-semibold cursor-pointer">Naslov bloka</h3>
          <span className="text-sm text-gray-500">01. jul 2025. 11:15</span>
        </div>
        <button className="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600">
          <FontAwesomeIcon icon={faTrash} className="w-5 h-5" />
        </button>
        <button className="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600">
          <FontAwesomeIcon icon={faPen} className="w-5 h-5" />
        </button>
      </div>

      <div className="bg-white p-4 rounded-lg shadow">Blok 2</div>
      <div className="bg-white p-4 rounded-lg shadow">Blok 3</div>
    </div>
  );
};

export default MainLayout;

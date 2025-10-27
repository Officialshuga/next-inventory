import { deleteItem, getAllItems } from "@/utils/actions";
import Link from "next/link";
import {AiOutlinePlusCircle, AiFillEdit, AiFillDelete} from "react-icons/ai"
export default async function Home() {
  const items = await getAllItems();
  console.log(items);
  return (
    <div className="container mx-auto p-4">
      <h1 className="text-3xl font-bold text-gray-800 mb-2">
        {" "}
        Product Inventory{" "}
      </h1>
      <p className="text-gray-600 mb-4">
        {" "}
        Learn to use NextJS Server Actions by building inventory applications{" "}
      </p>
      <Link href="/inventory">
        <button className="flex items-center bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded">
          <AiOutlinePlusCircle className="mr-2" />
        </button>
      </Link>
      <div className="mt-5 overflow-x-auto shadow-md sm:rounded-lg">
        <table className="w-full text-sm text-left text-gray-500">
          <thead className="text-xs text-gray-700 uppercase bg-gray-50">
            <tr>
              <th scope="col" className="px-6 py-3">
                {" "}
                Product Name
              </th>
              <th scope="col" className="px-6 py-3">
                {" "}
                Quantity
              </th>
              <th scope="col" className="px-6 py-3">
                {" "}
                Description
              </th>
              <th scope="col" className="px-6 py-3">
                {" "}
                Actions
              </th>
            </tr>
          </thead>
          <tbody>
            {items?.map((item) => (
              <tr key={item._id} className="bg-white border-b">
                <td className="px-6 py-4 font-mediy=um text-gray-900 whitespace-nowrap">
                  {item.name}
                </td>
                <td className="px-6 py-4"> {item.quantity}</td>
                <td className="px-6 py-4"> {item.description}</td>
                <td className="px-6 py-4">
                  <Link
                    href={`/inventory/${item._id}`}
                    className="text-blue-500 hover:text-blue-700 mr-2"
                  >
                    <AiFillEdit />
                  </Link>
                  <form action={deleteItem.bind(null, item._id)}>
                    <input
                      type="hidden"
                      name="id"
                      value={item._id.toString()}
                    />
                    <button type="submit" className="text-red-500 hover:text-red-700">
                        <AiFillDelete />
                    </button>
                  </form>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

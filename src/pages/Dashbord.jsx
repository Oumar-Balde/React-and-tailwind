
import { BiMessage, BiUser } from "react-icons/bi"
import { useLoaderData } from "react-router-dom"
export function Dashbord() {
  
  return <>
    <div className="grid grid-cols-1 p-4 justify-between gap-3 sm:grid-cols-2 md:grid-cols-4">
      <Card name={"Utilisateur"} icon={BiUser} />
      <Card name={"Messages"} icon={BiMessage} />
      <Card name={"Utilisateur"} icon={BiUser} />
      <Card name={"Utilisateur"} icon={BiUser} />
    </div>
    <div className="md:grid grid-cols-2 p-4 gap-4 ">
      <div className="overflow-x-auto">
        <table className="table  text-gray-300 border-gray-400  mb-4 md:mb-0">
          <thead className="bg-gray-800">
            <tr>
              <th>N°</th>
              <th>Name</th>
              <th>Telephone</th>
              <th>Status</th>
            </tr>
          </thead>
          <tbody>
            <TableRow
              id={1}
              name={'BALDE Alpha oumar'}
              phone={"625 136 808"}
              classe={"badge-primary"}
              badge={"Success"}
            />
            <TableRow
              id={1}
              name={'BALDE Alpha oumar'}
              phone={"625 136 808"}
              classe={"badge-success"}
              badge={"Success"}
            />
            <TableRow
              id={1}
              name={'BALDE Alpha oumar'}
              phone={"625 136 808"}
              classe={"badge-warnning"}
              badge={"Success"}
            />
            <TableRow
              id={1}
              name={'BALDE Alpha oumar'}
              phone={"625 136 808"}
              classe={"badge-warnning"}
              badge={"Success"}
            />
            <TableRow
              id={1}
              name={'BALDE Alpha oumar'}
              phone={"625 136 808"}
              classe={"badge-warnning"}
              badge={"Success"}
            />
            <TableRow
              id={1}
              name={'BALDE Alpha oumar'}
              phone={"625 136 808"}
              classe={"badge-warnning"}
              badge={"Success"}
            />
            <TableRow
              id={1}
              name={'BALDE Alpha oumar'}
              phone={"625 136 808"}
              classe={"badge-warnning"}
              badge={"Success"}
            />
          </tbody>
        </table>
      </div>
      
      <div className="bg-gray-600 rounded-lg card shadow-lg p-4">
        <p className="w-full text-gray-300">Lorem ipsum dolor sit amet consectetur adipisicing elit. Esse, officia facilis? Ad laboriosam laborum culpa aut, porro nam quo aspernatur placeat eum quas modi aliquam in enim consequuntur similique sapiente?</p>
      </div>
    </div>
  </>
}

const Card = (props) => {
  return (
    <div className="card shadow-zinc-300 bg-gray-700 hover:bg-linear-to-bl from-gray-300 to-gray-500">
      <div className="card-body">
        <div className="card-title">
          <h1 className="text-zinc-300">{props.name}</h1>
        </div>
        <div className="flex justify-between items-center">
          <h1 className="stat-value text-gray-300">1,002</h1>
          < props.icon size={30} className="text-blue-400" />
        </div>
      </div>
    </div>
  )
}
const TableRow = (props) => {
  return <tr className="hover:bg-gray-900">
    <td>{props.id}</td>
    <td>{props.name}</td>
    <td>{props.phone}</td>
    <td>
      <div className={`${props.classe} badge `}>{props.badge}</div>
    </td>
  </tr>
}
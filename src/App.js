import './App.css';
import { tabledata, tableHeaderLabel } from './constant';
import { useEffect, useState } from 'react';

function App() {
  const [tableDatas, setTableData] = useState([...tabledata?.rows])
  const [inputData, setInputData] = useState(0)
  const [inputValue, setInputValue] = useState(0)

  //main menu
  const handleAllocation = (id, item, val) => {
    let value = item?.value + ((item?.value / 100) * Number(val))
    //percentage=
    if (id == "electronics") {

      item = { ...item, value: value, variance: val }
      setTableData([item, tableDatas[1]])
    } else {
      item = { ...item, value: value, variance: val }
      setTableData([tableDatas[0], item])
    }
  }
  const handleAlloctionValue = (id, item, val) => {
    let value = item?.value + Number(val)
    let persentage = ((Number(val) / item?.value) * 100)
    if (id == "electronics") {
      item = { ...item, value: value, variance: persentage }
      setTableData([item, tableDatas[1]])
    } else {
      item = { ...item, value: value, variance: persentage }
      setTableData([tableDatas[0], item])
    }
  }

  //sub menu

  const handleSubAllocation = (itemid, subMenuid, item, val, index) => {
    let indexValue = itemid == "furniture" ? 1 : 0 
    const data = tableDatas[indexValue] 
    let submenuData = data?.children[index] 
    let value = submenuData?.value + ((submenuData?.value / 100) * Number(val))
    let totalValue = tableDatas[indexValue]?.value + ((submenuData?.value / 100) * Number(val))
    let variation = (totalValue - submenuData?.value) / 100
 
    let persentage = (submenuData?.value / (Number(val)) * 100) 
    submenuData = { ...submenuData, value: value, variance: val } 
    const submenudatas = data?.children?.map(i => {
      if (i.id == subMenuid) {
        return submenuData
      } else {
        return i
      }

    }) 
    tableDatas[indexValue] = { ...tableDatas[indexValue], value: totalValue, variance: variation, children: submenudatas }
    setTableData([...tableDatas])
  }
  const handleSubAlloctionValue = (itemid, subMenuid, item, val, index) => {
    let indexValue = itemid == "furniture" ? 1 : 0 
    const data = tableDatas[indexValue] 
    let submenuData = data?.children[index] 
    let value = ((submenuData?.value + Number(val)-submenuData?.value)/ submenuData?.value)*100
    console.log("value",submenuData?.value,val)
    let totalValue = tableDatas[indexValue]?.value + Number(val)
    let variation = (totalValue - submenuData?.value) / 100
   
    submenuData = { ...submenuData, value: submenuData?.value + Number(val), variance: value } 
    const submenudatas = data?.children?.map(i => {
      if (i.id == subMenuid) {
        return submenuData
      } else {
        return i
      }

    }) 
    tableDatas[indexValue] = { ...tableDatas[indexValue], value: totalValue, variance: variation, children: submenudatas }
    setTableData([...tableDatas])
  }


  const handleInput = (e) => {
    setInputValue(e.target.value)
  }
  const handleInputChange = (e) => {
    setInputData(e.target.value)
  }
  return (
    <div className="App">
      <h1>Simple Hierarchical Table Website</h1>
      <table>
        <trow>
          {tableHeaderLabel?.map(headerLabel => <td key={headerLabel?.id}>{headerLabel?.content}</td>)}
        </trow>
        <tbody>
          {tableDatas?.length > 0 && tableDatas?.map(tData => <div key={tData?.id + tData?.label} className='tableData'>
            <trow>
              <td>{tData?.label}</td>
              <td>{tData?.value}</td>
              <td><input type='text' placeholder='enter the value' onChange={handleInput} /></td>
              <td><button onClick={() => handleAllocation(tData?.id, tData, inputValue)}>button1</button></td>
              <td><button onClick={() => handleAlloctionValue(tData?.id, tData, inputValue)}>button2</button></td>
              <td>{tData?.variance}</td>
            </trow>
            {tData?.children?.map((item, index) => <>
              <trow key={item?.id + item?.label}>
                <td>-- {item?.label}</td>
                <td>{item?.value}</td>
                <td><input type='text' onChange={handleInputChange} placeholder='enter the value' /></td>
                <td><button onClick={() => handleSubAllocation(tData?.id, item?.id, item, inputData, index)}>button1</button></td>
                <td><button onClick={() => handleSubAlloctionValue(tData?.id, item?.id, item, inputData, index)}>button2</button></td>
                <td>{item?.variance}</td>
              </trow>
            </>)}
          </div>)}
        </tbody>
      </table>
    </div>
  );
}

export default App;

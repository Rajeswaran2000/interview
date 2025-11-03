export const tableHeaderLabel = [{
    id: "label",
    content: "Label"
  },
  {
    id: "value",
    content: "Value"
  }, {
    id: "input",
    content: "Input"
  }, {
    id: "allocation",
    content: "Allocation %"
  }, {
    id: "allocationVal",
    content: "Allocation Val"
  }, {
    id: "variance",
    content: "Variance %"
  }]

  export const tabledata={
  rows: [
    {
      id: "electronics",
      label: "Electronics",
      value: 1400, 
       variance:0,
      children: [
        {
          id: "phones",
          label: "Phones",
          value: 800,
          variance:0
        },
        {
          id: "laptops",
          label: "Laptops",
          value: 700,
           variance:0
        }
      ]
    },
    {
      id: "furniture",
      label: "Furniture",
      value: 1000, 
       variance:0,
      children: [
        {
          id: "tables",
          label: "Tables",
          value: 300,
           variance:0
        },
        {
          id: "chairs",
          label: "Chairs",
          value: 700,
           variance:0
        }
      ]
    }
  ]
}
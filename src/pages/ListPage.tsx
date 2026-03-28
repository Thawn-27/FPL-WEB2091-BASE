import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { Button, message, Popconfirm, Table } from "antd";
import axios from "axios";
import toast from "react-hot-toast";
import { Link } from "react-router-dom";

function ListPage() {

  const QueryClient = useQueryClient();
  const columns = [
    {title: 'ID' , dataIndex: "id"},
    {title: 'Title' , dataIndex: "title"},
    { title: 'Duration', dataIndex: "duration"},
    { title: 'Thumbnail', render: (_: any , record: any) => {return <img width={50} src={record.thumbnail}></img>}},
    { title: 'Category', dataIndex: "category"},
    {title: "Tien Ich" , render: (_ : any , record : any) => {
      return <div>
        <Link to={`/edit/${record.id}`}><Button>Edit</Button></Link>,

        <Popconfirm
          title="Delete movie"
          description="Ban co muon xoa hay khong"
          okText="Yes"
          cancelText="No"
          onConfirm={() => mutate(record.id)}
        >
          <Button danger>Delete</Button>
        </Popconfirm>
      </div>
    }}
  ]

  const {mutate} =  useMutation({
    mutationFn: async (id: number) => {
      return await axios.delete(`http://localhost:3000/courses/${id}`)
    }, 

    onSuccess() {
      QueryClient.invalidateQueries({ queryKey: ['courses']})
      message.success("Them Du Lieu Thanh Cong")
    },
    
  })

  const {data} = useQuery({
    queryKey: ["courses"],
    queryFn: async () => {
      const res = await axios.get("http://localhost:3000/courses")
      console.log(res.data)
      return res.data
    }
  })

  
  return (
    <div className="p-6">
      <h1 className="text-2xl font-semibold mb-6">Danh sách</h1>

      <div className="overflow-x-auto">
        <Table columns={columns} dataSource={data} />
      </div>
    </div>
  );
}

export default ListPage;

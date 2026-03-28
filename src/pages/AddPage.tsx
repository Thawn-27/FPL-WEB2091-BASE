import { useMutation } from "@tanstack/react-query";
import { Button, Form, Input, InputNumber, message, Select } from "antd";
import axios from "axios";
import { useNavigate } from "react-router-dom";

function AddPage() {
const nav = useNavigate()

  const {mutate} = useMutation({
    mutationFn: async (values: any) => {
      return await axios.post('http://localhost:3000/courses' , values)
    },
    onSuccess() {
      message.success("Them moi thanh cong")
      nav("/list")
    }
  })
  const onFinish = (values : any) => {
    mutate(values)
  }

  return (
    <div className="p-6">
      <h1 className="text-2xl font-semibold mb-6">Thêm mới</h1>

      <Form layout="vertical" onFinish={onFinish}  className="space-y-6">
        {/* Text input */}
        <Form.Item label="title" name="title" rules={[
          { required: true, message: 'Không được để trống tiêu đề!' },
          { min: 2, message: 'Ít nhất 2 ký tự!' },
          
        ]}>
          <Input placeholder="Nhập thông tin" />
        </Form.Item>

        {/* Select */}
        <Form.Item   label="duration" name="duration" rules={[
          { required: true, message: 'Không được để duration !' },

        ]}>
          <InputNumber  placeholder="Nhập thông tin"  />
        </Form.Item>
        <Form.Item label="thumbnail" name="thumbnail" rules={[
          { required: true, message: 'Không được để thumbnail !' },

        ]}>
          <Input placeholder="Nhập thông tin"  />
        </Form.Item>
        <Form.Item label="category" name="category" rules={[
          { required: true, message: 'Không được để Categotry!' },

        ]}>
          <Input placeholder="Chọn danh mục" />
        </Form.Item>

        {/* Submit button */}
        <Button type="primary" htmlType="submit">
          Submit
        </Button>
      </Form>
    </div>
  );
}

export default AddPage;

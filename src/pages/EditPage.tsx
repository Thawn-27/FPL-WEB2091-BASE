import { useMutation, useQuery } from "@tanstack/react-query";
import { Button, Form, Input, InputNumber, message, Select } from "antd";
import { useForm } from "antd/es/form/Form";
import axios from "axios";
import { useEffect } from "react";
import { data, useNavigate, useParams } from "react-router-dom";

function EditPage() {
  const nav = useNavigate()

  const {id} = useParams();
  const [form] = Form.useForm();


  const {data} = useQuery({
    queryKey: ['edit'],
    queryFn: async () => {
      const res = await axios.get(`http://localhost:3000/courses/${id}`)
      console.log(res.data)
      return res.data
    }
  })

  useEffect(() => {
    if (data) {
      console.log(data)
      form.setFieldsValue(data);
    }
  }, [data])

  const { mutate } = useMutation({
    mutationFn: async (values: any) => {
      return await axios.put(`http://localhost:3000/courses/${id}`, values)
    },
    onSuccess() {
      message.success("Sua thanh cong")
      nav("/list")
    }
  })
  const onFinish = (values: any) => {
    mutate(values)
  }

  return (
    <div className="p-6">
      <h1 className="text-2xl font-semibold mb-6">Thêm mới</h1>

      <Form layout="vertical" form={form} onFinish={onFinish} className="space-y-6">
        {/* Text input */}
        <Form.Item label="title" name="title" rules={[
          { required: true, message: 'Không được để trống tiêu đề!' },
          { min: 2, message: 'Ít nhất 2 ký tự!' },

        ]}>
          <Input placeholder="Nhập thông tin" />
        </Form.Item>

        {/* Select */}
        <Form.Item label="duration" name="duration" rules={[{
type: "number",min: 0
        },
          { required: true, message: 'Không được để duration !' },

        ]}>
          <InputNumber placeholder="Nhập thông tin" />
        </Form.Item>
        <Form.Item label="thumbnail" name="thumbnail" rules={[
          { required: true, message: 'Không được để thumbnail !' },

        ]}>
          <Input placeholder="Nhập thông tin" />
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

export default EditPage;

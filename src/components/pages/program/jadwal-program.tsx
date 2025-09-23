import { TypeProgram } from "@/configs/enums";
import { useDisclosure } from "@/hooks/useDisclosure";
import errorResponse from "@/lib/error";
import { getDayOfWeek } from "@/lib/utils";
import ProgramService from "@/services/program/program.service";
import { ProgramType } from "@/services/program/types";
import UserService from "@/services/user/user.service";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import {
  Button,
  Collapse,
  Form,
  Input,
  Modal,
  Select,
  Switch,
  TimePicker,
  Typography,
} from "antd";
import dayjs from "dayjs";
import moment from "moment";
import { useState } from "react";
import { toast } from "sonner";
const timezone = moment.tz.guess();

function JadwalProgram({ program }: { program: ProgramType }) {
  const modal = useDisclosure();
  const [form] = Form.useForm();
  const [loading, setLoading] = useState(false);
  const queryClient = useQueryClient();

  const type = Form.useWatch("type", form);

  const { data: facilitators } = useQuery({
    queryKey: ["FASILITATORS"],
    queryFn: async () => {
      const response = await UserService.getAllTeacher({
        page: 1,
        limit: 1000,
      });
      return response;
    },
  });

  const handleSubmit = async (val: any) => {
    try {
      setLoading(true);
      console.log("val", val);
      const payload = {
        ...val,
        start_time: dayjs(val.times[0]).format("HH:mm"),
        end_time: dayjs(val.times[1]).format("HH:mm"),
        timezone,
        is_active: !!val?.is_active,
        type: val.type === TypeProgram.ONLINE ? "online" : "offline",
      };
      const res = await ProgramService.addSchedule(program.id, payload);
      if (res.success) {
        toast.success("Jadwal berhasil ditambahkan!");
        form.resetFields();
      }
      queryClient.invalidateQueries({ queryKey: ["PROGRAM", program.id] });
      modal.onClose();
      form.resetFields();
    } catch (error: any) {
      errorResponse(error);
      throw new Error("Terjadi kesalahan");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="border rounded-xl p-3 space-y-3">
      <p className="font-bold">Jadwal</p>
      <div className="flex flex-col items-center justify-center gap-1">
        {program?.schedules?.length === 0 && (
          <Typography.Text className="text-sm">
            Belum ada jadwal untuk program ini
          </Typography.Text>
        )}
        <Collapse accordion className="w-full">
          {program?.schedules?.map((schedule) => {
            const title = `${getDayOfWeek(schedule.day_of_week)} | ${
              schedule.start_time
            } - ${schedule.end_time}`;
            return (
              <Collapse.Panel header={title} key={schedule.id}>
                <p>
                  <strong>Tipe:</strong> {schedule.type}
                </p>
                <p>
                  <strong>Aktif:</strong> {schedule.is_active ? "Ya" : "Tidak"}
                </p>

                {schedule.type === "online" ? (
                  <>
                    <p>
                      <strong>Zoom URL:</strong> {schedule.zoom_join_url ?? "-"}
                    </p>
                    <p>
                      <strong>Passcode:</strong> {schedule.zoom_passcode ?? "-"}
                    </p>
                    <p>
                      <strong>Fasilitator:</strong>{" "}
                      {schedule.fasilitator?.name ?? "-"}
                    </p>
                  </>
                ) : (
                  <>
                    <p>
                      <strong>Lokasi:</strong> {schedule.location_name ?? "-"}
                    </p>
                    <p>
                      <strong>Alamat:</strong>{" "}
                      {schedule.location_address ?? "-"}
                    </p>
                  </>
                )}
              </Collapse.Panel>
            );
          })}
        </Collapse>
        <Button type="dashed" onClick={() => modal.onOpen()}>
          Tambah Jadwal
        </Button>
      </div>

      <Modal
        open={modal.isOpen}
        maskClosable={false}
        onCancel={() => {
          modal.onClose();
          form.resetFields();
        }}
        okText="Tambah"
        okButtonProps={{
          onClick: () => {
            form.submit();
          },
        }}
        confirmLoading={loading}
        title={<Typography.Title level={4}>Jadwal Baru</Typography.Title>}
      >
        <Form
          form={form}
          requiredMark
          layout="vertical"
          onFinish={handleSubmit}
        >
          <Form.Item
            label="Tipe Program"
            name="type"
            rules={[{ required: true, message: "Tipe program harus diisi" }]}
          >
            <Select
              placeholder="Pilih Tipe Program"
              options={[
                {
                  label: TypeProgram.OFFLINE,
                  value: TypeProgram.OFFLINE,
                },
                {
                  label: TypeProgram.ONLINE,
                  value: TypeProgram.ONLINE,
                },
              ]}
            />
          </Form.Item>
          <Form.Item
            label="Hari"
            name="day_of_week"
            rules={[{ required: true, message: "Hari harus diisi" }]}
          >
            <Select
              placeholder="Pilih Hari"
              options={[
                { label: "Senin", value: 1 },
                { label: "Selasa", value: 2 },
                { label: "Rabu", value: 3 },
                { label: "Kamis", value: 4 },
                { label: "Jumat", value: 5 },
                { label: "Sabtu", value: 6 },
                { label: "Minggu", value: 7 },
              ]}
            />
          </Form.Item>
          <Form.Item
            label="Jam"
            name="times"
            className="w-full !mb-2"
            rules={[{ required: true, message: "Jam harus diisi" }]}
          >
            <TimePicker.RangePicker
              placeholder={["Waktu Mulai", "Waktu Selesai"]}
              className="w-full"
              showSecond={false}
            />
          </Form.Item>

          <Form.Item
            label="Fasilitator"
            name="fasilitator"
            rules={[{ required: true, message: "Fasilitator harus diisi" }]}
          >
            <Select
              placeholder="Pilih Fasilitator"
              options={facilitators?.data.map((fac) => ({
                label: fac.name,
                value: fac.id,
              }))}
            />
          </Form.Item>

          {type === TypeProgram.ONLINE && (
            <>
              <Form.Item label="Zoom ID (Jika ada)" name="zoom_meeting_id">
                <Input maxLength={255} placeholder="Zoom ID" />
              </Form.Item>
              <Form.Item label="Zoom URL (Jika ada)" name="zoom_join_url">
                <Input maxLength={255} placeholder="https//..." />
              </Form.Item>
            </>
          )}
          {type === TypeProgram.OFFLINE && (
            <>
              <Form.Item label="Nama Lokasi" name="location_name">
                <Input maxLength={255} placeholder="Lokasi" />
              </Form.Item>
              <Form.Item label="Alamat Lokasi" name="location_address">
                <Input.TextArea
                  maxLength={255}
                  placeholder="Alamat Lokasi (google maps URL, alamat, dll)"
                />
              </Form.Item>
            </>
          )}
          <Form.Item name="is_active" label="Jadwal Aktif">
            <Switch size="default" />
          </Form.Item>
        </Form>
      </Modal>
    </div>
  );
}

export default JadwalProgram;

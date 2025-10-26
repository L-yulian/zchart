import { useEffect, useRef } from "react";
import * as echarts from "echarts";
// @ts-ignore
import { BorderBox1 } from "@jiaminghi/data-view-react";
import "./box.css";
// type Props = {}

const Box1 = () => {
  const chartRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (chartRef.current) {
      const chart = echarts.init(chartRef.current);
      // 配置图表选项...
      const options = {
        tooltip: {
          trigger: "item",
        },
        legend: {
          top: "5%",
          left: "center",
        },
        series: [
          {
            name: "Access From",
            type: "pie",
            radius: ["40%", "70%"],
            avoidLabelOverlap: false,
            itemStyle: {
              borderRadius: 10,
              borderColor: "#fff",
              borderWidth: 2,
            },
            label: {
              show: false,
              position: "center",
            },
            emphasis: {
              label: {
                show: true,
                fontSize: 40,
                fontWeight: "bold",
              },
            },
            labelLine: {
              show: false,
            },
            data: [
              { value: 1048, name: "Search Engine" },
              { value: 735, name: "Direct" },
              { value: 580, name: "Email" },
              { value: 484, name: "Union Ads" },
              { value: 300, name: "Video Ads" },
            ],
          },
        ],
      };
      chart.setOption(options)
      // 在useEffect中返回一个清理函数，用于在组件卸载时销毁图表实例
      return () => {
        chart.dispose();
      };
    }
  }, []);

  return (
    <div className="box1">
      <BorderBox1>
        <div ref={chartRef} style={{ width: "100%", height: "100%" }}></div>
      </BorderBox1>
    </div>
  );
};

export default Box1;

import { useRef, useEffect } from "react";
import * as echarts from "echarts";
// @ts-ignore
import { BorderBox1 } from "@jiaminghi/data-view-react";
import "./box.css";
// type Props = {}

const Box2 = () => {
  const chartRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (chartRef.current) {
      const chart = echarts.init(chartRef.current);
      // 配置图表选项...
      const options = {
        xAxis: {
          type: "category",
          data: ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"],
        },
        yAxis: {
          type: "value",
        },
        series: [
          {
            data: [120, 200, 150, 80, 70, 110, 130],
            type: "bar",
          },
        ],
      };
      chart.setOption(options);
      // 在useEffect中返回一个清理函数，用于在组件卸载时销毁图表实例
      return () => {
        chart.dispose();
      };
    }
  }, []);
  return (
    <div className="box2">
      <BorderBox1>
        <div ref={chartRef} style={{ width: "100%", height: "100%" }}></div>
      </BorderBox1>
    </div>
  );
};

export default Box2;

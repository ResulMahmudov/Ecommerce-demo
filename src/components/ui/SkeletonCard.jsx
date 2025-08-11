
import { Skeleton } from 'antd';

const SkeletonCard = () => {
  return (
   <div>
             <Skeleton.Image active={true} style={{width:"100%", height:"400px"}}/>
          </div>
  )
}

export default SkeletonCard
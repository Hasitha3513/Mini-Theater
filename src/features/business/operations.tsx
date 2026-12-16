import {Navigate} from 'react-router-dom';
import type {BusinessWorkspace} from '../../lib/business-api';
import {AdminRefunds} from './refunds';
import {Publisher} from './publisher';
import {ConfigurationCentre} from './settings';
import {ReferralManager} from './benefits';
export function BusinessOperations({section,data}:{section:string;data:BusinessWorkspace}){return section==='loyalty'?<Navigate to="/admin/loyalty" replace/>:section==='refunds'?<AdminRefunds data={data}/>:section==='referrals'?<ReferralManager data={data}/>:['content','hero','advertisements'].includes(section)?<Publisher key={section} kind={section as 'content'|'hero'|'advertisements'} data={data}/>:<ConfigurationCentre key={section} data={data} initialGroup={section==='loyalty'?'loyalty':'general'}/>}

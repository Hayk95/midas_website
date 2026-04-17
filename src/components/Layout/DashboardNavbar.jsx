'use client';

import React from 'react';
import '../../styles/dashboard.css';
import NotificationIcon from "../../assets/icons/notification.svg";
import ConnectIcon from "../../assets/icons/connect.svg";
import SearchIcon from "../../assets/icons/search.svg";

export default function DashboardNavbar() {
    return (
        <div className={'dashboard-navbar'}>
            <div className={'navbar-search'}>
                <input type='text' placeholder='Search...'/>
                <img src={SearchIcon.src || SearchIcon} alt={'search'} className={'icon-search'}/>
            </div>
            <div className={'navbar-avatar-wrap'}>
                <div className={'navbar-notification-wrap'}>
                    <div className={'navbar-notification'}>
                        <img src={NotificationIcon.src || NotificationIcon} alt={'notification'}/>
                        <div className={'navbar-notification-count'}>
                            <span>10</span>
                        </div>
                    </div>
                    <div className={'navbar-notification'}>
                        <img src={ConnectIcon.src || ConnectIcon} alt={'Connect'}/>
                        <div className={'navbar-notification-count'}>
                            <span>1</span>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
